import { supabase } from '../supabase';
import type { Profile } from '../database.types';

// ─── Types ───
export interface CreateProfileParams {
  id: string;
  displayName: string;
  fullName?: string | null;
  username?: string | null;
  email: string;
  provider: string;
  avatarUrl?: string | null;
  emailVerified?: boolean;
}

export interface UpdateProfileParams {
  display_name?: string;
  username?: string;
  avatar_url?: string | null;
}

// ─── Profile Operations ───

/** Fetch a user's profile by their auth ID */
export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    // PGRST116 = "no rows found" — profile hasn't been created yet
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return data;
}

/** Generate a sensible fallback username if none provided */
function generateFallbackUsername(email: string, displayName: string): string {
  const base = email.split('@')[0] || displayName.replace(/\s+/g, '_') || 'user';
  const clean = base.toLowerCase().replace(/[^a-z0-9_]/g, '');
  const randomSuffix = Math.floor(Math.random() * 10000);
  return `${clean}${randomSuffix}`;
}

/**
 * Ensure a user profile exists in the database.
 * The Supabase trigger `handle_new_user` creates profiles on signup,
 * but OAuth flows may race — this provides a fallback upsert.
 */
export async function ensureProfile(params: CreateProfileParams): Promise<Profile> {
  // Try to fetch the existing profile first (the trigger may have already created it)
  const existing = await fetchProfile(params.id);
  if (existing) return existing;

  const username = params.username || generateFallbackUsername(params.email, params.displayName);

  // If the trigger hasn't created it yet, insert manually
  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: params.id,
        display_name: params.displayName,
        full_name: params.fullName || null,
        username,
        email: params.email,
        provider: params.provider,
        avatar_url: params.avatarUrl || null,
        email_verified: params.emailVerified || false,
        last_login_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** Update a user's profile */
export async function updateProfile(userId: string, updates: UpdateProfileParams): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** Update the last login timestamp for a user */
export async function updateLastLogin(userId: string): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', userId);
    
  if (error) {
    console.error('Failed to update last login:', error);
  }
}

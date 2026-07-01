import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow, format } from 'date-fns';

/** Tailwind class merge utility */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a date as relative time (e.g. "2 hours ago") */
export function timeAgo(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

/** Format a date nicely (e.g. "Jun 2, 2026") */
export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy');
}

/** Count words in a string */
export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Get user initials from a name or email */
export function getInitials(name: string | null | undefined): string {
  if (!name) return '??';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

/** Platform display metadata */
export const platformMeta: Record<string, { label: string; emoji: string; color: string }> = {
  instagram: { label: 'Instagram', emoji: '📸', color: 'from-pink-500 to-purple-500' },
  linkedin: { label: 'LinkedIn', emoji: '💼', color: 'from-blue-600 to-blue-400' },
  twitter: { label: 'Twitter/X', emoji: '𝕏', color: 'from-sky-500 to-cyan-400' },
  tiktok: { label: 'TikTok', emoji: '🎵', color: 'from-rose-500 to-pink-400' },
};

/** Truncate text to a max length with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

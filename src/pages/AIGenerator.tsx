import { useState } from 'react';
import { DashboardShell } from '../components/layout/DashboardShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Input';
import { 
  Sparkles, Copy, Save, CheckCircle2, SlidersHorizontal, 
  MessageCircle, Globe, FileText, 
  RefreshCw, Image as ImageIcon
} from 'lucide-react';
import { generateContent, type Platform, type Tone, type ContentLength } from '../lib/gemini';
import { useSavePostMutation, useTrackUsageMutation } from '../hooks/usePosts';
import toast from 'react-hot-toast';
import { wordCount } from '../lib/utils';

const platforms: { id: Platform; label: string; icon: any }[] = [
  { id: 'twitter', label: 'Twitter/X', icon: MessageCircle },
  { id: 'linkedin', label: 'LinkedIn', icon: Globe },
  { id: 'instagram', label: 'Instagram', icon: ImageIcon },
  { id: 'tiktok', label: 'TikTok', icon: FileText },
];

const tones: { id: Tone; label: string; emoji: string }[] = [
  { id: 'professional', label: 'Professional', emoji: '💼' },
  { id: 'casual', label: 'Casual', emoji: '😊' },
  { id: 'persuasive', label: 'Persuasive', emoji: '🎯' },
  { id: 'humorous', label: 'Humorous', emoji: '😄' },
  { id: 'inspirational', label: 'Inspirational', emoji: '✨' },
];

export function AIGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('twitter');
  const [selectedTone, setSelectedTone] = useState<Tone>('professional');
  const [selectedLength, setSelectedLength] = useState<ContentLength>('medium');
  
  const { mutateAsync: savePost, isPending: isSaving } = useSavePostMutation();
  const { mutateAsync: trackUsage } = useTrackUsageMutation();

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setResult('');
    
    try {
      const generatedText = await generateContent({
        platform: selectedPlatform,
        tone: selectedTone,
        topic: prompt,
        length: selectedLength,
      });

      // Simple typing effect for UX
      let i = 0;
      const interval = setInterval(() => {
        setResult(generatedText.substring(0, i));
        i += Math.max(1, Math.floor(generatedText.length / 50)); // speed based on length
        if (i > generatedText.length) {
          setResult(generatedText);
          clearInterval(interval);
        }
      }, 20);

      // Track usage in background
      await trackUsage({
        action: 'generate_post',
        tokensUsed: Math.round(generatedText.length / 4), // rough estimate
        platform: selectedPlatform,
      });

    } catch (error: any) {
      toast.error(error.message || 'Generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!result) return;
    try {
      await savePost({
        platform: selectedPlatform,
        tone: selectedTone,
        topic: prompt.slice(0, 100), // use first 100 chars of prompt as topic
        content: result,
        word_count: wordCount(result),
        is_favorite: false,
      });
      toast.success('Post saved to history!');
    } catch (error: any) {
      toast.error('Failed to save post');
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardShell>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">AI Generator</h1>
        <p className="text-white/50 mt-1">Create high-quality content tailored to your exact needs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ── Left Column — Controls ── */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Output Type */}
          <Card className="flex flex-col gap-5">
            <div className="flex items-center gap-2 border-b border-white/5 pb-4">
              <SlidersHorizontal className="w-5 h-5 text-white/50" />
              <h3 className="font-semibold text-white">Parameters</h3>
            </div>
            
            <div>
              <label className="text-sm font-medium text-white/70 mb-2.5 block">Content Length</label>
              <div className="grid grid-cols-3 gap-2">
                {(['short', 'medium', 'long'] as ContentLength[]).map(len => (
                  <button 
                    key={len}
                    onClick={() => setSelectedLength(len)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${
                      selectedLength === len 
                        ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' 
                        : 'bg-white/[0.03] text-white/50 hover:bg-white/[0.06] border border-white/[0.05]'
                    }`}
                  >
                    {len}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Platform Selector */}
          <Card className="flex flex-col gap-5">
            <h3 className="font-semibold text-white text-sm">Target Platform</h3>
            <div className="grid grid-cols-2 gap-2">
              {platforms.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlatform(p.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selectedPlatform === p.id
                      ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                      : 'bg-white/[0.03] text-white/50 hover:bg-white/[0.06] border border-white/[0.05]'
                  }`}
                >
                  <p.icon className="w-4 h-4" />
                  {p.label}
                </button>
              ))}
            </div>
          </Card>

          {/* Tone Selector */}
          <Card className="flex flex-col gap-5">
            <h3 className="font-semibold text-white text-sm">Tone of Voice</h3>
            <div className="flex flex-col gap-2">
              {tones.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTone(t.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                    selectedTone === t.id
                      ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                      : 'bg-white/[0.02] text-white/50 hover:bg-white/[0.05] border border-white/[0.03]'
                  }`}
                >
                  <span className="text-lg">{t.emoji}</span>
                  {t.label}
                  {selectedTone === t.id && (
                    <CheckCircle2 className="w-4 h-4 ml-auto text-primary-400" />
                  )}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* ── Right Column — Editor & Output ── */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Prompt Input */}
          <Card className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-white">What would you like to create?</label>
              <span className="text-xs text-white/30">{prompt.length} / 2000</span>
            </div>
            <Textarea 
              placeholder="E.g., Write a persuasive email campaign introducing our new AI scheduling feature to existing customers..."
              className="min-h-[160px] text-base leading-relaxed bg-white/[0.01]"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              maxLength={2000}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-white/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                {platforms.find(p => p.id === selectedPlatform)?.label} · {tones.find(t => t.id === selectedTone)?.label}
              </div>
              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating || !prompt}
                className="min-w-[180px]"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Generate Content
                  </span>
                )}
              </Button>
            </div>
          </Card>

          {/* Result Area */}
          {(result || isGenerating) && (
            <Card className="flex flex-col animate-[fadeInUp_0.4s_ease-out]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary-400" />
                  Generated Result
                </h3>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" size="sm" className="h-9 px-3 gap-2" 
                    onClick={copyToClipboard}
                    disabled={!result}
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-9 px-3 gap-2" disabled={!result || isSaving} onClick={handleSave}>
                    {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    <span className="hidden sm:inline">{isSaving ? 'Saving...' : 'Save'}</span>
                  </Button>
                </div>
              </div>
              
              <div className="bg-white/[0.02] rounded-xl border border-white/[0.05] p-6 sm:p-8 text-white/80 whitespace-pre-wrap leading-relaxed text-[15px] min-h-[250px]">
                {isGenerating ? (
                  <div className="flex flex-col gap-4">
                    <div className="w-3/4 h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                    <div className="w-full h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                    <div className="w-5/6 h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                    <div className="w-0 h-6"></div>
                    <div className="w-2/3 h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                    <div className="w-full h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                    <div className="w-4/5 h-4 bg-white/[0.06] rounded-md animate-pulse"></div>
                  </div>
                ) : (
                  <>
                    {result}
                    <span className="inline-block w-0.5 h-5 bg-primary-400 ml-0.5 animate-pulse align-text-bottom"></span>
                  </>
                )}
              </div>

              {result && !isGenerating && (
                <div className="flex items-center gap-4 mt-5 pt-5 border-t border-white/5 text-xs text-white/30">
                  <span>{result.split(/\s+/).length} words</span>
                  <span>·</span>
                  <span>{result.length} characters</span>
                  <span>·</span>
                  <span>{platforms.find(p => p.id === selectedPlatform)?.label} optimized</span>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}

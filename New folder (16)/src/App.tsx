import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Download, 
  Archive, 
  User, 
  CheckCircle2, 
  Loader2, 
  ExternalLink,
  Clapperboard,
  Scissors,
  Zap,
  Github,
  Monitor,
  Smartphone,
  Square,
  Video as VideoIcon,
  X,
  Play,
  Layers
} from 'lucide-react';
import { Video, AppState, UserProfile } from './types';
import { cn, formatDuration, generateVideoThumbnail } from './lib/utils';

// --- Components ---

const Logo = () => (
  <motion.div 
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ 
      type: 'spring', 
      stiffness: 400, 
      damping: 12,
      duration: 0.8
    }}
    className="flex items-center gap-4 group cursor-pointer"
  >
    <div className="relative">
      <div className="absolute inset-0 bg-brand-primary/20 rounded-xl blur-lg group-hover:bg-brand-primary/40 transition-all duration-500" />
      <div className="relative w-11 h-11 bg-brand-card border border-brand-border rounded-xl flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
        <div className="absolute inset-0 bg-linear-to-br from-brand-primary/10 to-transparent rounded-xl" />
        <Layers className="w-6 h-6 text-brand-primary relative z-10" />
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-primary rounded-lg flex items-center justify-center shadow-lg border-2 border-brand-bg">
          <Zap className="w-3 h-3 text-white fill-current" />
        </div>
      </div>
    </div>
    <div className="flex flex-col">
      <span className="font-sans font-black text-2xl tracking-tighter text-brand-text leading-none flex items-center gap-1">
        CLIPFETCH
      </span>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary flex items-center gap-2">
        <div className="w-4 h-px bg-brand-primary/30" />
        Curation Engine
      </span>
    </div>
  </motion.div>
);

const Sidebar = ({ 
  onSearch, 
  isSearching 
}: { 
  onSearch: (q: string, limit: number, orientation: string) => void; 
  isSearching: boolean;
}) => {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(12);
  const [ratio, setRatio] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query, limit, ratio);
  };

  return (
    <aside className="w-[280px] h-screen fixed left-0 top-0 sidebar-gradient p-8 flex flex-col justify-between z-50">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-primary/40" />
      <div className="space-y-12">
        <Logo />

        <motion.form 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit} 
          className="space-y-8"
        >
          <div className="space-y-4">
            <label className="label-micro">Keyword Search</label>
            <input 
              type="text" 
              placeholder="e.g. Cyberpunk Neon"
              className="input-field w-full"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            <label className="label-micro">Content Count</label>
            <div className="space-y-3">
              <div className="flex justify-between text-xs text-brand-text-muted font-bold tracking-tight">
                <span>Clips per Fetch</span>
                <span className="text-brand-primary">{limit}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="40" 
                value={limit}
                onChange={(e) => setLimit(parseInt(e.target.value))}
                className="slider"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="label-micro">Aspect Ratio</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'all', label: 'All', icon: <Clapperboard className="w-3" /> },
                { id: 'landscape', label: 'Wide', icon: <Monitor className="w-3" /> },
                { id: 'portrait', label: 'Mobile', icon: <Smartphone className="w-3" /> },
                { id: 'square', label: 'Square', icon: <Square className="w-3" /> },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRatio(opt.id)}
                  className={cn(
                    "flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border",
                    ratio === opt.id 
                      ? "bg-brand-primary/10 border-brand-primary text-brand-primary shadow-lg shadow-brand-primary/10" 
                      : "bg-[#141417] border-brand-border text-brand-text-muted hover:border-brand-text-muted/50"
                  )}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={isSearching}
            className="btn-primary w-full flex items-center justify-center gap-2 group"
          >
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Clapperboard className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Refetch Media</>}
          </motion.button>
        </motion.form>
      </div>

      <div className="bg-[#141417] p-5 rounded-2xl border border-brand-border/50 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-full blur-2xl -mr-8 -mt-8 group-hover:bg-brand-primary/10 transition-colors" />
        <div className="flex justify-between items-center mb-1 relative z-10">
          <span className="font-bold text-sm">Public Mode</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
            <span className="text-[10px] text-brand-primary font-bold tracking-widest uppercase">Live</span>
          </div>
        </div>
        <p className="text-[11px] text-brand-text-muted/60 relative z-10 font-medium">Enjoy unlimited high-speed curation. No credits required.</p>
      </div>
    </aside>
  );
};

interface VideoCardProps {
  video: Video;
  isSelected: boolean;
  onToggle: (v: Video) => void;
  onPreview: (v: Video) => void;
}

const SmartThumbnail = ({ video, className }: { video: Video, className?: string }) => {
  const [src, setSrc] = useState(video.thumbnail);
  const [captureAttempted, setCaptureAttempted] = useState(false);

  const performCapture = useCallback(() => {
    if (video.url && !captureAttempted) {
      setCaptureAttempted(true);
      generateVideoThumbnail(video.url)
        .then(setSrc)
        .catch(() => {
          // Final fallback is Picsum handled in render
        });
    }
  }, [video.url, captureAttempted]);

  useEffect(() => {
    let active = true;
    if (!video.thumbnail) {
      performCapture();
    } else {
      setSrc(video.thumbnail);
    }
    return () => { active = false; };
  }, [video.thumbnail, performCapture]);

  return (
    <img 
      src={src || `https://picsum.photos/seed/${video.id}/640/360?blur=10`} 
      alt={video.source} 
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        // If image fails (e.g. broken guessed vimeo url), try frame capture
        if (!captureAttempted) {
          performCapture();
        } else {
          // If capture also failed, use final fallback
          e.currentTarget.src = `https://picsum.photos/seed/${video.id}/640/360?blur=10`;
        }
      }}
    />
  );
};

const VideoCard: React.FC<VideoCardProps> = ({ 
  video, 
  isSelected, 
  onToggle,
  onPreview
}) => (
    <motion.div 
      layout
      whileHover={{ y: -8, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      className={cn(
        "group relative bg-brand-card rounded-2xl overflow-hidden cursor-pointer premium-border card-glow transition-all duration-500",
        isSelected && "ring-2 ring-brand-primary ring-offset-4 ring-offset-brand-bg scale-[1.02]"
      )}
      onClick={() => onPreview(video)}
    >
    <div className="aspect-video bg-zinc-900 relative overflow-hidden group/video">
      <SmartThumbnail 
        video={video}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-50"
      />
      
      {/* scanline effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] z-10 bg-[length:100%_2px,3px_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 z-20">
        <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-xl">
           <Play className="w-6 h-6 fill-current" />
        </div>
      </div>

      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggle(video);
        }}
        className={cn(
          "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10",
          isSelected ? "bg-brand-primary text-white scale-110 shadow-lg" : "bg-black/40 backdrop-blur-md text-white/50 border border-white/10 hover:bg-white/20 hover:text-white"
        )}
      >
        {isSelected ? <CheckCircle2 className="w-5 h-5" /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
      </button>

      <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] font-medium text-white/80">
        {formatDuration(video.duration)}
      </div>
    </div>

    <div className="p-4 flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold truncate text-brand-text">{video.user}</h3>
        <a 
          href={video.user_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-brand-text-muted hover:text-brand-primary transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink className="w-3 link-hover" />
        </a>
      </div>
      <div className="flex justify-between text-[11px] text-brand-text-muted uppercase font-bold tracking-wider">
        <span>{video.source}</span>
        <span>HD Clips</span>
      </div>
    </div>
  </motion.div>
);

const BundleBar = ({ 
  selectedVideos, 
  onBundle, 
  onClear, 
  state 
}: { 
  selectedVideos: Video[]; 
  onBundle: () => void; 
  onClear: () => void;
  state: AppState;
}) => {
  const count = selectedVideos.length;
  
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 right-8 left-[312px] glass-bottom p-6 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between z-40 gap-6 shadow-2xl shadow-black/50 border border-white/5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-8 flex-1 overflow-hidden">
            <div className="flex items-center gap-4 shrink-0">
               <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-primary/20 animate-bounce-subtle">
                  {count}
               </div>
               <div className="selection-info hidden md:block">
                 <strong className="text-xl font-extrabold block text-brand-text tracking-tight">Clips Ready</strong>
                 <span className="text-brand-text-muted text-[10px] font-bold uppercase tracking-[0.2em]">Queue Infrastructure</span>
               </div>
            </div>

            <div className="flex items-center gap-2 overflow-hidden flex-1 mask-fade-right">
              <AnimatePresence>
                {selectedVideos.map((v, i) => (
                  <motion.div
                    key={v.id}
                    initial={{ scale: 0, x: -20 }}
                    animate={{ scale: 1, x: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 shrink-0 group relative cursor-help"
                  >
                    <SmartThumbnail 
                      video={v} 
                      className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <Zap className="w-3 h-3 text-white fill-current" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {state === 'bundling' && (
              <div className="w-[180px] space-y-2 shrink-0">
                <div className="flex justify-between label-micro">
                  <span>Assembling Bundle</span>
                  <span className="text-brand-primary">Processing...</span>
                </div>
                <div className="h-1 w-full bg-brand-border/30 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="h-full bg-brand-primary rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" 
                  />
                </div>
              </div>
            )}
          </div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClear}
            className="px-6 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-white transition-colors"
          >
            Reset
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBundle}
            disabled={state === 'bundling'}
            className="bg-brand-primary text-white hover:bg-[#9d7cf8] font-extrabold py-4 px-10 rounded-xl flex items-center gap-3 transition-all active:scale-95 text-sm shadow-xl shadow-brand-primary/20"
          >
            {state === 'bundling' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Bundling
              </>
            ) : (
              <>
                <Download className="w-5 h-5 stroke-[2.5]" />
                Finalize Bundle
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
  );
};

const VideoPreviewModal = ({ 
  video, 
  onClose, 
  isSelected, 
  onToggle 
}: { 
  video: Video | null; 
  onClose: () => void;
  isSelected: boolean;
  onToggle: (v: Video) => void;
}) => {
  const [poster, setPoster] = useState<string | undefined>(video?.thumbnail || undefined);

  useEffect(() => {
    let active = true;
    if (video && !video.thumbnail && video.url) {
      generateVideoThumbnail(video.url).then(res => {
        if (active) setPoster(res);
      });
    } else {
      setPoster(video?.thumbnail || undefined);
    }
    return () => { active = false; };
  }, [video]);

  return (
    <AnimatePresence>
      {video && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
            onClick={onClose} 
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl aspect-video sm:aspect-[21/9] bg-brand-card rounded-[2rem] overflow-hidden shadow-2xl border border-brand-border flex flex-col lg:flex-row"
          >
            <div className="flex-1 bg-black relative group">
              <video 
                key={video.url}
                src={video.url}
                poster={poster}
                className="w-full h-full object-contain"
                controls
                autoPlay
                loop
              />
            </div>

          <div className="w-full lg:w-[320px] p-10 flex flex-col justify-between bg-brand-card border-l border-brand-border/50">
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                   <span className="label-micro text-brand-primary">Previewing</span>
                </div>
                <button 
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-text-muted hover:text-white transition-all hover:rotate-90"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="label-micro">Content Creator</label>
                  <h2 className="text-3xl font-extrabold text-brand-text leading-tight tracking-tighter">{video.user}</h2>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-2">
                  <div className="space-y-1.5">
                    <span className="label-micro">Source Port</span>
                    <p className="text-sm font-bold capitalize text-brand-text">{video.source}</p>
                  </div>
                  <div className="space-y-1.5">
                    <span className="label-micro">Runtime</span>
                    <p className="text-sm font-bold text-brand-text">{formatDuration(video.duration)}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-4">
                 <button 
                   onClick={() => onToggle(video)}
                   className={cn(
                     "w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-extrabold text-sm transition-all active:scale-95",
                     isSelected 
                      ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/30" 
                      : "bg-brand-primary text-white shadow-2xl shadow-brand-primary/30"
                   )}
                 >
                   {isSelected ? (
                     <>
                       <CheckCircle2 className="w-5 h-5" />
                       Included
                     </>
                   ) : (
                     <>
                       <Archive className="w-5 h-5" />
                       Add to Bundle
                     </>
                   )}
                 </button>

                 <a 
                   href={video.url}
                   download
                   className="w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm bg-white/5 border border-brand-border/50 hover:bg-white/10 transition-all text-brand-text"
                 >
                   <Download className="w-5 h-5" />
                   Direct Link
                 </a>
              </div>
            </div>

            <div className="pt-10 border-t border-brand-border/50 flex items-center justify-between">
               <span className="label-micro tracking-[0.3em]">System Ready</span>
               <div className="flex gap-1.5">
                 <div className="w-1 h-1 rounded-full bg-brand-primary" />
                 <div className="w-1 h-4 bg-brand-border rounded-full" />
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
  );
};

const ProcessingOverlay = ({ 
  isOpen, 
  count 
}: { 
  isOpen: boolean; 
  count: number;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-6"
      >
        <div className="absolute inset-0 bg-brand-bg/80 backdrop-blur-2xl" />
        
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-brand-card border border-brand-border rounded-[2.5rem] p-12 text-center shadow-2xl"
        >
          <div className="relative w-24 h-24 mx-auto mb-10">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-brand-primary/10 rounded-full border-dashed" 
            />
            <div className="absolute inset-0 bg-brand-primary/20 rounded-3xl blur-2xl animate-pulse" />
            <div className="relative w-full h-full bg-brand-card border border-brand-border rounded-3xl flex items-center justify-center">
              <Layers className="w-10 h-10 text-brand-primary animate-bounce-subtle" />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold text-brand-text mb-2 tracking-tighter">Assembling Pipeline</h2>
          <p className="text-brand-text-muted font-medium mb-10">Compiling <span className="text-brand-text font-bold text-brand-primary">{count} optimized clips</span> into your ZIP infrastructure.</p>

          <div className="space-y-4">
             <div className="flex justify-between label-micro mb-0">
                <span>Bundle Integrity</span>
                <span className="text-brand-primary animate-pulse">Processing</span>
             </div>
             <div className="h-2 w-full bg-brand-border/30 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-1/2 bg-linear-to-r from-transparent via-brand-primary to-transparent"
                />
             </div>
             <p className="text-[10px] text-brand-text-muted font-bold uppercase tracking-widest pt-2">Do not close this application</p>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const ErrorOverlay = ({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[250] flex items-center justify-center p-6"
      >
        <div className="absolute inset-0 bg-red-950/20 backdrop-blur-2xl" />
        
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-brand-card border border-red-500/20 rounded-[2.5rem] p-12 text-center shadow-2xl"
        >
          <div className="relative w-20 h-20 mx-auto mb-8">
            <div className="absolute inset-0 bg-red-500/10 rounded-3xl blur-xl" />
            <div className="relative w-full h-full bg-brand-card border border-red-500/20 rounded-3xl flex items-center justify-center">
              <X className="w-8 h-8 text-red-500" />
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-brand-text mb-2 tracking-tighter">Pipeline Interruption</h2>
          <p className="text-brand-text-muted font-medium mb-8">An unexpected error occurred in your curation stream. Please verify your connection and retry.</p>

          <button 
            onClick={onClose}
            className="w-full py-4 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-all active:scale-95"
          >
            Acknowledge & Dismiss
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default function App() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [state, setState] = useState<AppState>('idle');
  const [lastQuery, setLastQuery] = useState('Stock Clips');
  const [lastOrientation, setLastOrientation] = useState('all');
  const [page, setPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(12);
  const [previewVideo, setPreviewVideo] = useState<Video | null>(null);

  const handleSearch = async (query: string, limit: number, orientation: string = 'all', isMore: boolean = false) => {
    const targetPage = isMore ? page + 1 : 1;
    const targetOrientation = isMore ? lastOrientation : orientation;
    
    if (isMore) {
      setState('fetching');
    } else {
      setState('searching');
      setVideos([]);
    }
    
    setLastQuery(query);
    setLastOrientation(targetOrientation);
    setCurrentLimit(limit);
    
    try {
      const res = await fetch(`/api/videos?query=${encodeURIComponent(query)}&per_page=${limit}&page=${targetPage}&orientation=${targetOrientation}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      if (isMore) {
        setVideos(prev => {
          const existingIds = new Set(prev.map(v => v.id));
          const uniqueNew = data.filter((v: Video) => !existingIds.has(v.id));
          return [...prev, ...uniqueNew];
        });
        setPage(targetPage);
      } else {
        setVideos(data);
        setPage(1);
      }
      
      setState('idle');
    } catch (err: any) {
      console.error(err);
      setState('error');
    }
  };

  const toggleSelection = (video: Video) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(video.id)) {
      newSelected.delete(video.id);
    } else {
      newSelected.add(video.id);
    }
    setSelectedIds(newSelected);
  };

  const handleBundle = async () => {
    if (selectedIds.size === 0) return;
    
    setState('bundling');
    try {
      const selectedVideos = videos.filter(v => selectedIds.has(v.id));
      const urls = selectedVideos.map(v => v.url);

      const response = await fetch('/api/bundle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });

      if (!response.ok) throw new Error('Failed to bundle');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `clipfetch-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
      
      setState('idle');
    } catch (err) {
      console.error(err);
      setState('error');
    }
  };

  return (
    <div className="flex bg-brand-bg min-h-screen">
      <Sidebar 
        onSearch={handleSearch} 
        isSearching={state === 'searching'} 
      />
      
      <main className="flex-1 ml-[280px] p-10 pb-40">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
             <div className="absolute -left-10 top-0 w-1 h-20 bg-brand-primary rounded-full hidden lg:block" />
            <h1 className="text-7xl font-extrabold tracking-tighter text-brand-text mb-2 block leading-[0.85]">{lastQuery}</h1>
          </motion.div>

          <div className="flex gap-4">
             <button 
               onClick={() => setSelectedIds(new Set())}
               className="px-6 py-3 bg-transparent border border-brand-border rounded-xl text-[11px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text hover:border-brand-text transition-all"
             >
               Purge
             </button>
             <button 
               onClick={() => {
                  const firstFive = videos.slice(0, 5).map(v => v.id);
                  setSelectedIds(new Set(firstFive));
               }}
               className="px-6 py-3 bg-brand-card border border-brand-border rounded-xl text-[11px] font-bold uppercase tracking-widest text-brand-text hover:bg-zinc-800 transition-all"
             >
               Top 5
             </button>
             <button 
               onClick={() => {
                  const allIds = videos.map(v => v.id);
                  setSelectedIds(new Set(allIds));
               }}
               className="px-6 py-3 bg-brand-text text-brand-bg rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all shadow-xl shadow-brand-primary/10"
             >
               Harvest All
             </button>
          </div>
        </div>

        <div className="scroll-mask pb-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {videos.length > 0 ? (
              <motion.div 
                key="grid"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { 
                    opacity: 1,
                    transition: { 
                      staggerChildren: 0.05,
                      delayChildren: 0.1
                    } 
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8"
              >
                {videos.map((video: Video) => (
                  <VideoCard 
                    key={video.id} 
                    video={video} 
                    isSelected={selectedIds.has(video.id)}
                    onToggle={toggleSelection}
                    onPreview={setPreviewVideo}
                  />
                ))}
              </motion.div>
            ) : state === 'searching' ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-video bg-brand-card border border-brand-border rounded-2xl animate-pulse flex items-center justify-center">
                    <VideoIcon className="text-brand-border w-12 h-12" />
                  </div>
                ))}
              </motion.div>
            ) : (
                <div className="py-40 text-center max-w-lg mx-auto">
                   <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-32 h-32 rounded-[2.5rem] bg-brand-card border border-brand-border mx-auto mb-10 flex items-center justify-center relative group"
                   >
                      <div className="absolute inset-0 bg-brand-primary/10 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Clapperboard className="w-12 h-12 text-brand-primary/40 relative z-10" />
                   </motion.div>
                   <h2 className="text-4xl font-extrabold text-brand-text mb-4 tracking-tighter">Enter the Pipeline</h2>
                   <p className="text-brand-text-muted font-medium text-lg leading-relaxed">ClipFetch AI abstracts the complexity of high-speed video curation. Start your search to populate your grid.</p>
                </div>
            )}
          </AnimatePresence>

          {videos.length > 0 && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => handleSearch(lastQuery, currentLimit, lastOrientation, true)}
                disabled={state !== 'idle'}
                className="group relative px-8 py-4 bg-brand-card border border-brand-border rounded-2xl text-sm font-bold text-brand-text hover:border-brand-primary transition-all active:scale-95 flex items-center gap-3 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-brand-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                {state === 'fetching' ? (
                  <Loader2 className="w-5 h-5 animate-spin text-brand-primary" />
                ) : (
                  <Zap className="w-4 h-4 text-brand-primary" />
                )}
                <span>{state === 'fetching' ? 'Fetching Engine...' : 'Fetch More Clips'}</span>
              </button>
            </div>
          )}
        </div>
      </main>

      <BundleBar 
        selectedVideos={videos.filter(v => selectedIds.has(v.id))} 
        onBundle={handleBundle} 
        onClear={() => setSelectedIds(new Set())}
        state={state}
      />

      <VideoPreviewModal 
        video={previewVideo}
        onClose={() => setPreviewVideo(null)}
        isSelected={previewVideo ? selectedIds.has(previewVideo.id) : false}
        onToggle={toggleSelection}
      />

      <ProcessingOverlay 
        isOpen={state === 'bundling'} 
        count={selectedIds.size} 
      />

      <ErrorOverlay 
        isOpen={state === 'error'} 
        onClose={() => setState('idle')} 
      />
    </div>
  );
}

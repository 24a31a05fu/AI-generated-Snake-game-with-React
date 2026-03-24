import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

const PLAYLIST = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "AI Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Dreams",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-fuchsia-500 to-purple-600"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Retro Future",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-emerald-500 to-teal-600"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-black/80 border-4 border-cyan-500 shadow-[0_0_20px_#00ffff,inset_0_0_20px_#00ffff] glitch-container">
      <div className="absolute inset-0 static-noise opacity-10 pointer-events-none" />
      
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex items-center gap-6 relative z-10">
        <div className={`w-20 h-20 bg-magenta-500 flex items-center justify-center shadow-[0_0_15px_#ff00ff] relative overflow-hidden`}>
          <Music className="w-8 h-8 text-white relative z-10" />
          {isPlaying && (
            <motion.div 
              animate={{ x: [-100, 100] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="absolute inset-0 bg-cyan-400/30 skew-x-12"
            />
          )}
        </div>

        <div className="flex-1 min-w-0 font-pixel">
          <h3 className="text-cyan-400 text-[10px] truncate glitch-text-jarring uppercase">{currentTrack.title}</h3>
          <p className="text-magenta-500 text-[8px] mt-1 truncate uppercase">SOURCE: {currentTrack.artist}</p>
          
          <div className="mt-4 space-y-2">
            <div className="h-2 w-full bg-white/10 border border-white/20 overflow-hidden">
              <motion.div 
                className={`h-full bg-cyan-400 shadow-[0_0_10px_#00ffff]`}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'tween', ease: 'linear' }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8 relative z-10">
        <div className="flex items-center gap-8">
          <button 
            onClick={handlePrev}
            className="p-2 text-cyan-400 hover:text-magenta-500 transition-all"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-cyan-400 text-black hover:bg-magenta-500 hover:text-white transition-all active:scale-90"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="p-2 text-cyan-400 hover:text-magenta-500 transition-all"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-magenta-500 font-mono-raw text-lg">
          <Volume2 className="w-4 h-4" />
          <span className="tracking-tighter">VOL_MAX</span>
        </div>
      </div>
    </div>
  );
}

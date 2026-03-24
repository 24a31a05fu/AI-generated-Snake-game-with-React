/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000000] text-white font-mono-raw selection:bg-magenta-500/30 overflow-hidden relative glitch-container">
      {/* Background Static & Noise */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 static-noise opacity-10" />
        <div className="absolute top-0 left-0 w-full h-1 bg-magenta-500/20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-500/20 animate-pulse" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 h-screen flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center mb-12 border-b-4 border-magenta-500 pb-4 screen-tear">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-magenta-500 flex items-center justify-center shadow-[0_0_20px_#ff00ff]">
              <Zap className="text-white w-8 h-8 fill-current" />
            </div>
            <div className="font-pixel">
              <h1 className="text-xl tracking-tighter glitch-text-jarring uppercase">GLITCH_CORE</h1>
              <p className="text-[8px] text-cyan-400 tracking-[0.4em] uppercase">SYSTEM_STATUS: UNSTABLE</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-12 text-[10px] font-pixel uppercase">
            <a href="#" className="text-magenta-500 border-b-2 border-magenta-500 pb-1">ARENA_01</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">RECORDS</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">STREAMS</a>
          </nav>

          <div className="flex items-center gap-4 font-pixel">
            <div className="px-4 py-2 bg-cyan-500 text-black text-[8px] font-bold tracking-widest uppercase">
              BUILD_7.4.2 <span className="animate-pulse">●</span>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Sidebar - Machine Stats */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-8">
            <div className="p-6 bg-black border-2 border-cyan-500 font-pixel">
              <div className="flex items-center gap-2 mb-6">
                <Gamepad2 className="w-4 h-4 text-cyan-400" />
                <h4 className="text-[8px] uppercase text-cyan-400">CMD_INPUTS</h4>
              </div>
              <ul className="space-y-4 text-[8px] text-white/60">
                <li className="flex justify-between"><span>NAV_X_Y</span> <span className="text-magenta-500">KEYS_DIR</span></li>
                <li className="flex justify-between"><span>HALT_SYS</span> <span className="text-magenta-500">SPACE_BAR</span></li>
                <li className="flex justify-between"><span>RST_CORE</span> <span className="text-magenta-500">KEY_R</span></li>
              </ul>
            </div>

            <div className="p-6 bg-black border-2 border-magenta-500 font-pixel">
              <div className="flex items-center gap-2 mb-6">
                <Music className="w-4 h-4 text-magenta-500" />
                <h4 className="text-[8px] uppercase text-magenta-500">AUDIO_FEED</h4>
              </div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-white/5 border border-white/10 overflow-hidden relative">
                  <div className="h-full w-2/3 bg-magenta-500 animate-[tear_0.5s_infinite]" />
                </div>
                <p className="text-[8px] text-cyan-400 mt-2 animate-pulse">DECODING_SIGNAL...</p>
              </div>
            </div>
          </div>

          {/* Center - Game */}
          <div className="lg:col-span-6 flex justify-center">
            <SnakeGame />
          </div>

          {/* Right Sidebar - Music Player */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-12">
            <MusicPlayer />
            
            <div className="hidden lg:block w-full text-right font-pixel">
              <p className="text-[32px] leading-none text-magenta-500/20 uppercase select-none glitch-text-jarring">
                RAW_DATA<br />STREAM
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-8 border-t-4 border-cyan-500 flex justify-between items-center text-[10px] font-pixel uppercase text-white/20">
          <p>EST_2026 // NEON_VOID_CORP</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-magenta-500 transition-colors">PROTOCOL</a>
            <a href="#" className="hover:text-magenta-500 transition-colors">ENCRYPTION</a>
            <a href="#" className="hover:text-magenta-500 transition-colors">UPLINK</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

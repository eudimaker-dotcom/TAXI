import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Smartphone, Maximize2, Minimize2, CircleUser } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
}

export default function AndroidFrame({ children }: AndroidFrameProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [time, setTime] = useState('07:30');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getUTCHours() + 1).padStart(2, '0'); // Angola UTC+1
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-0 md:p-6 transition-all duration-300">
      {/* Desktop Toggle and Title */}
      <div className="hidden md:flex items-center justify-between w-full max-w-sm mb-4 px-2 text-white">
        <div className="flex items-center gap-2">
          <span className="text-xs tracking-wider font-bold text-blue-400 font-display">ANGOLAN KINETIC SYSTEM</span>
        </div>
        <button
          id="btn-toggle-fullscreen"
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          title={isFullscreen ? "Show Phone Bezel" : "Expand to Fullscreen"}
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>

      {isFullscreen ? (
        // Expanded Viewport
        <div className="w-full min-h-screen bg-slate-50 text-slate-900 shadow-2xl flex flex-col relative transition-all duration-300">
          <div className="flex-1 overflow-y-auto flex flex-col">
            {children}
          </div>
        </div>
      ) : (
        // Phone Bezel Simulator
        <div className="relative w-full max-w-[412px] h-screen md:h-[840px] bg-[#171c1f] rounded-none md:rounded-[40px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-0 md:border-[12px] border-[#2c3134] flex flex-col overflow-hidden transition-all duration-300">
          
          {/* Camera Notch / Speaker */}
          <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-[#2c3134] rounded-b-2xl z-50">
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-[#171c1f] rounded-full"></div>
            <div className="absolute top-1.5 right-6 w-2 h-2 bg-[#171c1f] rounded-full"></div>
          </div>

          {/* Phone Status Bar */}
          <div className="bg-[#171c1f] text-white text-xs px-6 py-2.5 flex justify-between items-center select-none z-40 shrink-0 select-none">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="text-[10px] tracking-wider text-blue-400 font-bold font-display">UNITEL</span>
              <span className="text-[9px] bg-blue-600 px-1 py-0.2 rounded text-white font-mono scale-90">5G</span>
            </div>
            {/* Clock */}
            <span className="font-semibold text-center absolute left-1/2 -translate-x-1/2 tracking-tighter">
              {time}
            </span>
            <div className="flex items-center gap-1.5">
              <Wifi size={12} className="text-slate-300" />
              <div className="flex items-center gap-0.5">
                <Battery size={13} className="text-slate-300" />
                <span className="text-[9px] text-slate-300">88%</span>
              </div>
            </div>
          </div>

          {/* Android Main Application Body */}
          <div className="flex-1 bg-[#f6fafe] text-[#171c1f] overflow-y-auto flex flex-col relative">
            {children}
          </div>

          {/* Android Navigation Soft Gesture Bar */}
          <div className="bg-white/80 backdrop-blur-md py-3 flex justify-center items-center shrink-0 border-t border-slate-100">
            <div className="w-28 h-1 bg-slate-300 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  );
}

import React from "react";
import { Zap } from "lucide-react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1E1E1E] text-white antialiased">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#00DD00]/20" />
        <span className="absolute inset-2 animate-spin rounded-full border-2 border-white/10 border-t-[#00DD00]" />
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00DD00] text-[#111111] shadow-lg shadow-[#00DD00]/30">
          <Zap className="h-7 w-7 fill-current" />
        </div>
      </div>

      {/* Brand Wordmark */}
      <h2 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Lime
      </h2>
      <p className="mt-1.5 text-xs font-semibold uppercase tracking-widest text-[#00DD00]">
        Ride Green
      </p>

      {/* Minimal Progress Track */}
      <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-[loadingBar_1.2s_ease-in-out_infinite] rounded-full bg-[#00DD00]" />
      </div>

      <style>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(80%); }
          100% { transform: translateX(220%); }
        }
      `}</style>
    </div>
  );
};

export default Loading;

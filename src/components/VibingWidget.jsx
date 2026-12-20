import React, { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";
import { useLocale } from "../locale-context";

export default function VibingWidget() {
  const { t } = useLocale();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleVibe = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      try {
        audio.volume = 0.25;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/vibing.mp3" loop preload="none" />
      <button
        type="button"
        onClick={toggleVibe}
        title={isPlaying ? t.vibingAudioPause : t.vibingAudioPlay}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/95 hover:bg-neutral-900 text-white text-xs font-sans shadow-lg shadow-neutral-900/10 border border-neutral-800 transition-transform active:scale-95 cursor-pointer backdrop-blur-xs select-none"
      >
        {isPlaying ? (
          <span className="flex items-center gap-1">
            <Pause size={11} className="fill-current text-neutral-100" />
            <span className="flex items-end gap-0.5 h-3 ml-0.5">
              <span className="w-0.5 bg-emerald-400 rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-2.5" />
              <span className="w-0.5 bg-emerald-400 rounded-full animate-[pulse_0.4s_ease-in-out_infinite] h-3" />
              <span className="w-0.5 bg-emerald-400 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-1.5" />
            </span>
          </span>
        ) : (
          <Play size={11} className="fill-current text-neutral-300" />
        )}
        <span className="font-medium text-neutral-200">
          {isPlaying ? t.vibingPlaying : t.vibingPaused}
        </span>
        <span className="text-neutral-500 font-light">|</span>
        <span className="text-neutral-300 font-normal">
          {t.vibingTitle}
        </span>
      </button>
    </>
  );
}

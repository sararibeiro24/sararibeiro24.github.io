import React, { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";
import { useLocale } from "../locale-context";

export default function VibingWidget() {
  const { t } = useLocale();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const toggleVibe = () => {
    if (!isPlaying) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!audioCtxRef.current && AudioContext) {
          audioCtxRef.current = new AudioContext();
        }
        if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }

        // Soft chill chord loop with gentle synth
        if (audioCtxRef.current) {
          const ctx = audioCtxRef.current;
          const notes = [261.63, 329.63, 392.0, 523.25, 440.0]; // C major pentatonic
          let step = 0;

          intervalRef.current = setInterval(() => {
            if (ctx.state === "running") {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = "sine";
              osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);
              gain.gain.setValueAtTime(0.001, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.1);
              gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 1.3);
              step = (step + 1) % notes.length;
            }
          }, 800);
        }
      } catch {
        // Fallback gracefully
      }
      setIsPlaying(true);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsPlaying(false);
    }
  };

  return (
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
  );
}

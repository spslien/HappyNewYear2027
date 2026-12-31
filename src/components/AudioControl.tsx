import { Pause, Play, Volume2, VolumeX, Music2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Howl } from "howler";
import { cn } from "../lib/utils";
import { createAmbientLoop } from "../lib/audio";

export function AudioControl() {
  const soundRef = useRef<Howl | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [error, setError] = useState("");

  useEffect(() => {
    const sound = createAmbientLoop((message) => {
      setError(message);
      setIsLoading(false);
      setIsPlaying(false);
    });
    sound.on("play", () => {
      setIsLoading(false);
      setIsPlaying(true);
    });
    sound.on("pause", () => setIsPlaying(false));
    sound.on("stop", () => setIsPlaying(false));
    soundRef.current = sound;
    setIsReady(true);

    return () => {
      sound.stop();
      sound.unload();
      soundRef.current = null;
      setIsReady(false);
    };
  }, []);

  function togglePlayback() {
    const sound = soundRef.current;
    if (!sound) {
      setError("Audio is not ready. Please reload the page and try again.");
      return;
    }

    setError("");
    if (sound.playing()) {
      sound.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      if (sound.state() === "unloaded") sound.load();
      sound.play();
    }
  }

  function toggleMute() {
    const nextMuted = !isMuted;
    soundRef.current?.mute(nextMuted);
    setIsMuted(nextMuted);
  }

  function updateVolume(value: string) {
    const nextVolume = Number(value);
    soundRef.current?.volume(nextVolume);
    setVolume(nextVolume);
  }

  return (
    <details className="audio-control">
      <summary className="audio-control__summary">
        <span aria-hidden="true" className={cn("audio-control__dot", isPlaying && "is-playing")} />
        <Music2 aria-hidden="true" size={17} />
        <span>{isPlaying ? "Playing audio" : "Ambient audio"}</span>
      </summary>
      <div aria-label="Ambient audio controls" className="audio-control__panel" role="group">
        <button className="audio-control__button" disabled={!isReady || isLoading} onClick={togglePlayback} type="button">
          {isPlaying ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          {isLoading ? "Loading" : isPlaying ? "Pause" : "Play"}
        </button>
        <button
          aria-label={isMuted ? "Unmute ambient audio" : "Mute ambient audio"}
          className="audio-control__button"
          onClick={toggleMute}
          type="button"
        >
          {isMuted ? <VolumeX aria-hidden="true" size={18} /> : <Volume2 aria-hidden="true" size={18} />}
          {isMuted ? "Unmute" : "Mute"}
        </button>
        <label className="audio-control__volume" htmlFor="ambient-volume">
          Volume
          <input
            id="ambient-volume"
            max="1"
            min="0"
            onChange={(event) => updateVolume(event.currentTarget.value)}
            step="0.05"
            type="range"
            value={volume}
          />
        </label>
        <p aria-live="polite" className={cn("audio-control__status", error && "has-error")} role="status">
          {error ||
            (!isReady
              ? "Preparing audio controls."
              : isLoading
                ? "Loading the ambient track."
                : isPlaying
                  ? "Music is playing."
                  : "Music is paused.")}
        </p>
      </div>
    </details>
  );
}

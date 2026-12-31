import { Music2, Pause, Play, Volume2, VolumeX, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

const YOUTUBE_VIDEO_ID = "NwFVSclD_uc";
const YOUTUBE_URL = `https://youtu.be/${YOUTUBE_VIDEO_ID}`;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTEvent {
  data: number;
  target: YTPlayer;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          height: string;
          width: string;
          videoId: string;
          playerVars: Record<string, number | string>;
          events: {
            onReady?: (event: YTEvent) => void;
            onStateChange?: (event: YTEvent) => void;
            onError?: () => void;
          };
        },
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYouTubeAPI(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve();
    };

    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("YouTube player could not be loaded."));
      document.head.appendChild(script);
    }
  });
}

export function AudioControl() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    loadYouTubeAPI()
      .then(() => {
        if (!active || !hostRef.current || !window.YT?.Player) return;

        const player = new window.YT.Player(hostRef.current, {
          height: "1",
          width: "1",
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: YOUTUBE_VIDEO_ID,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              if (!active) return;
              event.target.setVolume(50);
              setIsReady(true);
            },
            onStateChange: (event) => {
              if (!active) return;
              const state = event.data;
              const YTState = window.YT?.PlayerState;
              if (state === (YTState?.PLAYING ?? 1)) {
                setIsLoading(false);
                setIsPlaying(true);
              } else if (state === (YTState?.BUFFERING ?? 3)) {
                setIsLoading(true);
              } else {
                setIsLoading(false);
                setIsPlaying(false);
              }
            },
            onError: () => {
              if (!active) return;
              setIsLoading(false);
              setIsPlaying(false);
              setError("This track could not be played here. You can open it on YouTube.");
            },
          },
        });
        playerRef.current = player;
      })
      .catch(() => {
        if (!active) return;
        setError("YouTube audio could not be loaded. Check your connection.");
      });

    return () => {
      active = false;
      playerRef.current?.destroy();
      playerRef.current = null;
      setIsReady(false);
    };
  }, []);

  function togglePlayback() {
    const player = playerRef.current;
    if (!player || !isReady) {
      setError("Audio is still loading. Please wait a moment and try again.");
      return;
    }

    setError("");
    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      player.playVideo();
    }
  }

  function toggleMute() {
    const player = playerRef.current;
    const nextMuted = !isMuted;
    if (player) {
      if (nextMuted) player.mute();
      else player.unMute();
    }
    setIsMuted(nextMuted);
  }

  function updateVolume(value: string) {
    const nextVolume = Number(value);
    playerRef.current?.setVolume(Math.round(nextVolume * 100));
    setVolume(nextVolume);
  }

  return (
    <details className="audio-control">
      <div aria-hidden="true" className="yt-audio-host">
        <div ref={hostRef} />
      </div>
      <summary className="audio-control__summary">
        <span aria-hidden="true" className={cn("audio-control__dot", isPlaying && "is-playing")} />
        <Music2 aria-hidden="true" size={17} />
        <span>{isPlaying ? "Playing song" : "Play song"}</span>
      </summary>
      <div aria-label="Music controls" className="audio-control__panel" role="group">
        <button
          className="audio-control__button"
          disabled={!isReady || isLoading}
          onClick={togglePlayback}
          type="button"
        >
          {isPlaying ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          {isLoading ? "Loading" : isPlaying ? "Pause" : "Play"}
        </button>
        <button
          aria-label={isMuted ? "Unmute song" : "Mute song"}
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
        <a
          className="audio-control__link"
          href={YOUTUBE_URL}
          rel="noreferrer"
          target="_blank"
        >
          <ExternalLink aria-hidden="true" size={14} />
          <span>Open on YouTube</span>
        </a>
        <p aria-live="polite" className={cn("audio-control__status", error && "has-error")} role="status">
          {error ||
            (!isReady
              ? "Preparing YouTube player..."
              : isLoading
                ? "Loading the song..."
                : isPlaying
                  ? "Song is playing."
                  : "Song is paused.")}
        </p>
      </div>
    </details>
  );
}

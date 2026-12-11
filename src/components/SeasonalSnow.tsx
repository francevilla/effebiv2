import { useEffect, useRef, useState, type CSSProperties } from "react";

const FLAKES = Array.from({ length: 38 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 13) % 24)}s`,
  duration: `${18 + ((index * 7) % 17)}s`,
  size: `${3 + ((index * 11) % 6)}px`,
  drift: `${((index * 19) % 80) - 40}px`,
  opacity: 0.35 + ((index * 17) % 55) / 100,
}));

/** Effetto stagionale facoltativo: neve decorativa e jingle solo su richiesta esplicita. */
export function SeasonalSnow() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [audioMessage, setAudioMessage] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => setPlaying(false);
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  async function toggleJingle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      audio.currentTime = 0;
      setPlaying(false);
      setAudioMessage("Jingle in pausa.");
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setAudioMessage("Jingle in riproduzione.");
    } catch {
      setAudioMessage("Impossibile riprodurre il jingle: verifica il supporto del browser al formato OGG.");
    }
  }

  return (
    <>
      {snowEnabled && (
        <div className="seasonal-snow" aria-hidden="true">
          {FLAKES.map((flake, index) => (
            <span
              key={index}
              className="seasonal-snow__flake"
              style={{
                "--flake-left": flake.left,
                "--flake-delay": flake.delay,
                "--flake-duration": flake.duration,
                "--flake-size": flake.size,
                "--flake-drift": flake.drift,
                "--flake-opacity": flake.opacity,
              } as CSSProperties}
            />
          ))}
        </div>
      )}

      <div className="fixed right-3 top-[5.5rem] z-50 flex flex-col items-end gap-2 sm:right-5" aria-label="Effetti natalizi">
        <div className="flex items-center gap-2 rounded-full border border-line bg-bg/95 p-1.5 shadow-md backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setSnowEnabled((enabled) => !enabled)}
            aria-pressed={snowEnabled}
            className="rounded-full px-3 py-2 text-xs font-semibold text-ink hover:bg-surface2"
          >
            {snowEnabled ? "❄ Neve: on" : "❄ Neve: off"}
          </button>
          <button
            type="button"
            onClick={toggleJingle}
            aria-pressed={playing}
            className="rounded-full bg-accent px-3 py-2 text-xs font-semibold text-white hover:bg-ink"
          >
            {playing ? "Ⅱ Pausa jingle" : "▶ Ascolta il jingle"}
          </button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">{audioMessage}</span>
      </div>
      <audio ref={audioRef} src="/audio/effebi.ogg" preload="none" />
    </>
  );
}

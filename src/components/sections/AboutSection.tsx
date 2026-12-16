import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../../data/infopackData';

export function AboutSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        void ctxRef.current.close();
      }
    };
  }, []);

  const setupBullhornFilter = (audio: HTMLAudioElement) => {
    if (ctxRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const source = ctx.createMediaElementSource(audio);

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 390;

    const midPresence = ctx.createBiquadFilter();
    midPresence.type = 'peaking';
    midPresence.frequency.value = 1480;
    midPresence.Q.value = 1.15;
    midPresence.gain.value = 7.5;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 3600;

    const shaper = ctx.createWaveShaper();
    const samples = 1024;
    const curve = new Float32Array(samples);
    const drive = 2.4;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + drive) * x * 20 * (Math.PI / 180)) / (Math.PI + drive * Math.abs(x));
    }
    shaper.curve = curve;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 1.05;

    source.connect(highpass);
    highpass.connect(midPresence);
    midPresence.connect(lowpass);
    lowpass.connect(shaper);
    shaper.connect(masterGain);
    masterGain.connect(ctx.destination);
  };

  const handleToggleMegaphone = async () => {
    if (!audioRef.current) {
      const audio = new Audio(ASSETS.megaphoneAudio);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    try {
      setupBullhornFilter(audio);
      if (ctxRef.current && ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume();
      }
      audio.currentTime = 0;
      await audio.play();
      setIsPlaying(true);
    } catch {
      try {
        audio.currentTime = 0;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <section
      id="why"
      className="relative bg-charcoal text-paper py-6 sm:py-8 border-b border-paper/20 overflow-hidden"
    >
      {/* Slow Full-Section Acoustic Waves Expanding One After Another Across the Entire Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[22%] md:left-[18%] top-[56%] -translate-y-1/2 w-[24rem] h-[18rem] -rotate-[14deg]">
          <svg
            viewBox="0 0 360 260"
            className="absolute inset-0 w-full h-full animate-page-wave-1 overflow-visible"
          >
            <path
              d="M 40 30 Q 175 130 40 230"
              fill="none"
              stroke="#D63B2C"
              strokeWidth={isPlaying ? '2.5' : '1.6'}
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 360 260"
            className="absolute inset-0 w-full h-full animate-page-wave-2 overflow-visible"
          >
            <path
              d="M 55 15 Q 205 130 55 245"
              fill="none"
              stroke="#ECE7DC"
              strokeWidth={isPlaying ? '2.2' : '1.3'}
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 360 260"
            className="absolute inset-0 w-full h-full animate-page-wave-3 overflow-visible"
          >
            <path
              d="M 70 0 Q 235 130 70 260"
              fill="none"
              stroke="#D63B2C"
              strokeWidth={isPlaying ? '2.2' : '1.4'}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/20 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal-bright whitespace-nowrap">
            ABOUT THE PROJECT · YOUTH EXCHANGE
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/70 whitespace-nowrap">
            THEATRE · DIALOGUE · STORYTELLING
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:gap-1 pt-2 sm:pt-0">
          <h2 className="poster-section-title text-paper text-balance">
            YOUNG PEOPLE HAVE A LOT <span className="text-signal-bright">TO SAY</span>
          </h2>
          <p className="editorial-slogan text-base sm:text-2xl text-paper/85">
            now they get the tools
          </p>
        </div>

        <div className="grid grid-cols-12 gap-3 sm:gap-5 items-center pt-1">
          {/* Frameless Floating Megaphone Centered Left Beside Copy */}
          <div className="col-span-5 flex items-center justify-center py-1">
            <div
              role="button"
              tabIndex={0}
              onClick={handleToggleMegaphone}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  void handleToggleMegaphone();
                }
              }}
              aria-label={
                isPlaying
                  ? 'Stop Voices in Action megaphone rally audio'
                  : 'Click megaphone to play Voices in Action rally audio'
              }
              aria-pressed={isPlaying}
              className="relative inline-flex items-center justify-center cursor-pointer select-none group focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal-bright"
            >
              {/* Diagonally Tilted Halftone Hand-Megaphone Die-Cut Sticker */}
              <img
                src={ASSETS.megaphoneSticker}
                alt="Hand holding a retro halftone megaphone sticker"
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`relative z-10 w-[90px] sm:w-[155px] md:w-[186px] h-auto object-contain -rotate-[12deg] transition-transform duration-200 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] ${
                  isPlaying ? 'scale-[1.03]' : 'group-hover:scale-[1.03]'
                }`}
              />

              {/* Original Crisp Diagonal Acoustic Sound Waves at the Horn Cone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 sm:-top-3 -right-3 sm:-right-7 md:-right-10 w-10 h-12 sm:w-20 sm:h-24 md:w-28 md:h-28 z-20 -rotate-[24deg]"
              >
                <svg
                  viewBox="0 0 160 150"
                  className="absolute inset-0 w-full h-full animate-diag-wave-1 overflow-visible"
                >
                  <path
                    d="M12 72 L38 52 L28 74 L60 54 L46 84 L74 70"
                    fill="none"
                    stroke="#D63B2C"
                    strokeWidth={isPlaying ? '5' : '4'}
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                  <path
                    d="M16 102 Q 44 114, 72 98"
                    fill="none"
                    stroke="#ECE7DC"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                  />
                </svg>

                <svg
                  viewBox="0 0 160 150"
                  className="absolute inset-0 w-full h-full animate-diag-wave-2 overflow-visible"
                >
                  <path
                    d="M20 40 C 44 26, 48 64, 72 48 C 86 38, 92 78, 68 96 C 54 106, 62 126, 36 124"
                    fill="none"
                    stroke="#ECE7DC"
                    strokeWidth={isPlaying ? '4' : '3'}
                    strokeLinecap="round"
                  />
                  <circle cx="88" cy="36" r="5" fill="#D63B2C" />
                  <circle cx="98" cy="84" r="4" fill="#113C56" stroke="#ECE7DC" strokeWidth="1.4" />
                </svg>

                <svg
                  viewBox="0 0 160 150"
                  className="absolute inset-0 w-full h-full animate-diag-wave-3 overflow-visible"
                >
                  <path
                    d="M28 84 L54 70 L44 96 L82 82 L68 110 L102 98"
                    fill="none"
                    stroke="#ECE7DC"
                    strokeWidth={isPlaying ? '4' : '3'}
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 22 L66 12 M78 62 L114 58 M52 126 L86 138"
                    fill="none"
                    stroke="#D63B2C"
                    strokeWidth="3.5"
                    strokeLinecap="square"
                  />
                </svg>
              </div>

              {/* Mouse Cursor Arrow Pointer + CLICK Stamp */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-1 right-0 sm:-right-4 z-30 flex items-center gap-0.5 sm:gap-1 scale-75 sm:scale-100 origin-bottom-right animate-tap-hand ${
                  isPlaying ? 'opacity-90' : 'opacity-100'
                }`}
              >
                <svg
                  viewBox="0 0 28 28"
                  className="w-5 h-5 sm:w-6 sm:h-6 -mt-2 drop-shadow-[0_3px_6px_rgba(0,0,0,0.7)]"
                >
                  <path
                    d="M4 3 L11 23 L14.5 16.5 L22 14 L4 3 Z"
                    fill="#ECE7DC"
                    stroke="#22211F"
                    strokeWidth="2.2"
                    strokeLinejoin="miter"
                  />
                  <path
                    d="M14.5 16.5 L20.5 22.5"
                    stroke="#ECE7DC"
                    strokeWidth="2.8"
                    strokeLinecap="square"
                  />
                </svg>
                <span className="bg-signal text-paper border border-paper px-1 sm:px-1.5 py-0.5 font-mono text-[0.5rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.14em] shadow-md">
                  {isPlaying ? 'PLAYING' : 'CLICK'}
                </span>
              </div>
            </div>
          </div>

          {/* About Copy */}
          <div className="col-span-7 flex flex-col justify-center gap-2 sm:gap-3.5 min-w-0">
            <p className="font-body text-[1.1875rem] sm:text-[0.9375rem] leading-snug sm:leading-relaxed text-paper/95 text-pretty">
              Many young people feel unheard in their communities.{' '}
              <strong className="font-bold text-signal-bright">Voices in Action</strong> brings them
              together from different countries to explore why, and to find ways to change it.
              Through{' '}
              <strong className="font-bold text-signal-bright">
                theatre, dialogue and storytelling
              </strong>
              , they build confidence, skills and friendships, then take ideas back home.
            </p>

            <div className="hidden sm:block border border-paper/25 bg-charcoal-soft p-2 sm:p-3">
              <span className="font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal-bright block mb-0.5 sm:mb-1">
                NON-FORMAL EDUCATION · ERASMUS+
              </span>
              <p className="font-body text-[0.9375rem] sm:text-xs leading-snug text-paper/85 text-pretty">
                Every session runs through active participation, peer dialogue, and collaborative
                creation, resulting in open resources that local youth communities can freely reuse.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

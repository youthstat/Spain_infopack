import {
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  RefreshCw,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS, PACKING_ITEMS, VENUE_NAME, VENUE_TOWN } from '../../data/infopackData';

const STORAGE_KEY = 'voices_in_action_packing_v1';

// Villanueva del Trabuco (Albergue Cien Canos) live current + multi-day forecast
const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=37.0289&longitude=-4.3375&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=6&timezone=Europe%2FMadrid';

interface PackingStickerSpec {
  key: string;
  src: string;
  trayClass: string;
  rotate: number;
}

const PACKING_STICKER_MAP: Record<
  string,
  { label: string; items: PackingStickerSpec[] }
> = {
  clothes: {
    label: 'Clothes',
    items: [
      {
        key: 'clothes',
        src: ASSETS.stickerPackClothes,
        trayClass: 'left-[29%] top-[45%] w-[36%] z-10',
        rotate: -4,
      },
    ],
  },
  'walking-shoes': {
    label: 'Boots & Camera',
    items: [
      {
        key: 'boots',
        src: ASSETS.stickerPackBoots,
        trayClass: 'left-[10%] top-[48%] w-[28%] z-20',
        rotate: -7,
      },
      {
        key: 'camera',
        src: ASSETS.stickerPackCamera,
        trayClass: 'left-[25%] top-[56%] w-[23%] z-[35]',
        rotate: 7,
      },
    ],
  },
  insurance: {
    label: 'Medkit & Insurance',
    items: [
      {
        key: 'medkit',
        src: ASSETS.stickerPackMedkit,
        trayClass: 'left-[46%] top-[51%] w-[24%] z-30',
        rotate: 4,
      },
    ],
  },
  'cultural-kit': {
    label: 'Ticket, Cassette & Gift',
    items: [
      {
        key: 'ticket',
        src: ASSETS.stickerPackTicket,
        trayClass: 'left-[52%] top-[31%] w-[24%] z-20',
        rotate: -10,
      },
      {
        key: 'cassette',
        src: ASSETS.stickerPackCassette,
        trayClass: 'left-[36%] top-[33%] w-[23%] z-20',
        rotate: -4,
      },
      {
        key: 'gift',
        src: ASSETS.stickerPackGift,
        trayClass: 'left-[59%] top-[50%] w-[23%] z-[45]',
        rotate: -5,
      },
    ],
  },
  'id-docs': {
    label: 'Passport / ID',
    items: [
      {
        key: 'passport',
        src: ASSETS.stickerPackPassport,
        trayClass: 'left-[65%] top-[42%] w-[20%] z-40',
        rotate: 8,
      },
    ],
  },
  'bottle-maps': {
    label: 'Bottle & Alarm Clock',
    items: [
      {
        key: 'bottle',
        src: ASSETS.stickerPackBottle,
        trayClass: 'left-[73%] top-[35%] w-[13%] z-30',
        rotate: 7,
      },
      {
        key: 'clock',
        src: ASSETS.stickerPackClock,
        trayClass: 'left-[15%] top-[34%] w-[20%] z-20',
        rotate: -8,
      },
    ],
  },
};

interface DailyForecast {
  date: string;
  label: string;
  fullLabel: string;
  weatherCode: number;
  minTemp: number;
  maxTemp: number;
}

interface WeatherState {
  temperature: number;
  weatherCode: number;
  forecast: DailyForecast[];
}

function describeWeather(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code === 1 || code === 2) return 'Partly Cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Morning Mist';
  if (code >= 51 && code <= 67) return 'Light Rain';
  if (code >= 80 && code <= 82) return 'Passing Showers';
  if (code >= 95) return 'Thunderstorms';
  return 'Mild Mountain Breeze';
}

function WeatherConditionIcon({ code, className }: { code: number; className?: string }) {
  if (code === 0) return <Sun className={className} aria-hidden="true" />;
  if (code === 1 || code === 2) return <CloudSun className={className} aria-hidden="true" />;
  if (code === 45 || code === 48) return <CloudFog className={className} aria-hidden="true" />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={className} aria-hidden="true" />;
  }
  if (code >= 95) return <CloudLightning className={className} aria-hidden="true" />;
  return <Cloud className={className} aria-hidden="true" />;
}

function formatDayShort(dateStr: string, index: number): string {
  if (index === 0) return 'Today';
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric' }).format(parsed);
}

function formatDayFull(dateStr: string, index: number): string {
  if (index === 0) return 'Today · Live';
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  }).format(parsed);
}

function formatMadridClock(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

export function GoodToKnowSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isSuitcaseOpen, setIsSuitcaseOpen] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length > 0;
      }
    } catch {
      // Ignore storage read errors
    }
    return false;
  });
  const [recentActionNote, setRecentActionNote] = useState<string | null>(null);

  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<boolean>(false);
  const [localClock, setLocalClock] = useState<string>(formatMadridClock);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const [dayDirection, setDayDirection] = useState<number>(1);
  const swipeStartX = useRef<number | null>(null);
  const didSwipeRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [checkedIds]);

  const fetchWeather = useCallback(async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch(WEATHER_API_URL);
      if (!res.ok) throw new Error('Weather request failed');
      const data = await res.json();
      const current = data?.current;
      const daily = data?.daily;
      if (!current || typeof current.temperature_2m !== 'number') {
        throw new Error('Malformed weather payload');
      }

      const times: string[] = Array.isArray(daily?.time) ? daily.time : [];
      const mins: number[] = Array.isArray(daily?.temperature_2m_min) ? daily.temperature_2m_min : [];
      const maxs: number[] = Array.isArray(daily?.temperature_2m_max) ? daily.temperature_2m_max : [];
      const codes: number[] = Array.isArray(daily?.weather_code) ? daily.weather_code : [];

      const forecast: DailyForecast[] = times.slice(0, 6).map((dateStr, idx) => ({
        date: dateStr,
        label: formatDayShort(dateStr, idx),
        fullLabel: formatDayFull(dateStr, idx),
        weatherCode: Number(codes[idx] ?? current.weather_code ?? 0),
        minTemp: Math.round(Number(mins[idx] ?? current.temperature_2m)),
        maxTemp: Math.round(Number(maxs[idx] ?? current.temperature_2m)),
      }));

      setWeather({
        temperature: Math.round(current.temperature_2m),
        weatherCode: Number(current.weather_code ?? 0),
        forecast,
      });
      setActiveDayIndex((prev) =>
        forecast.length > 0 ? Math.min(prev, forecast.length - 1) : 0,
      );
      setWeatherError(false);
    } catch {
      setWeatherError(true);
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchWeather();
    const weatherInterval = window.setInterval(() => {
      void fetchWeather();
    }, 5 * 60 * 1000);
    const clockInterval = window.setInterval(() => {
      setLocalClock(formatMadridClock());
    }, 30 * 1000);

    return () => {
      window.clearInterval(weatherInterval);
      window.clearInterval(clockInterval);
    };
  }, [fetchWeather]);

  const toggleItem = (id: string) => {
    const isCurrentlyChecked = checkedIds.includes(id);
    if (!isCurrentlyChecked) {
      setIsSuitcaseOpen(true);
      const stickerInfo = PACKING_STICKER_MAP[id];
      if (stickerInfo) {
        setRecentActionNote(`Dropped ${stickerInfo.label} into suitcase!`);
      }
      setCheckedIds((prev) => [...prev, id]);
    } else {
      const next = checkedIds.filter((item) => item !== id);
      setRecentActionNote(null);
      setCheckedIds(next);
    }
  };

  const resetChecklist = () => {
    setCheckedIds([]);
    setIsSuitcaseOpen(false);
    setRecentActionNote(null);
  };

  const totalDays = weather?.forecast.length ?? 0;
  const activeDay = weather?.forecast[activeDayIndex] ?? weather?.forecast[0];

  const slideDay = (nextIndex: number, dir?: number) => {
    if (totalDays === 0) return;
    setDayDirection(dir ?? (nextIndex > activeDayIndex ? 1 : -1));
    setActiveDayIndex((nextIndex + totalDays) % totalDays);
  };

  const handleWeatherPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    swipeStartX.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handleWeatherPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null || totalDays <= 1) return;
    const diff = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(diff) > 30) {
      didSwipeRef.current = true;
      slideDay(diff < 0 ? activeDayIndex + 1 : activeDayIndex - 1, diff < 0 ? 1 : -1);
    }
  };

  const packedCount = checkedIds.length;
  const totalCount = PACKING_ITEMS.length;
  const allPacked = packedCount === totalCount;

  const displayedTemp =
    activeDayIndex === 0 && weather
      ? weather.temperature
      : activeDay
        ? activeDay.maxTemp
        : weather?.temperature ?? 0;
  const displayedCode =
    activeDayIndex === 0 && weather
      ? weather.weatherCode
      : activeDay
        ? activeDay.weatherCode
        : weather?.weatherCode ?? 0;

  return (
    <section
      id="good-to-know"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/20 pb-2">
          <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            GOOD TO KNOW · PACKING &amp; WEATHER
          </span>
          <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            {VENUE_TOWN} · CHECKLIST
          </span>
        </div>

        {/* Mobile Stacked Layout: Heading -> [Weather + Pointer in 1 Row] -> Interactive Suitcase + Checklist */}
        {(() => {
          const headingBlock = (
            <div>
              <h2 className="poster-section-title text-charcoal">
                GOOD TO <span className="text-signal">KNOW</span>
              </h2>
              <p className="editorial-slogan text-lg sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
                live forecast and packing essentials
              </p>
              <p className="font-body text-[1.1875rem] sm:text-[0.875rem] leading-snug text-charcoal/85 mt-1.5 sm:mt-2 text-pretty">
                Track the live forecast for{' '}
                <strong className="font-bold text-signal">Villanueva del Trabuco, Malaga Province</strong>{' '}
                and pack smartly for theatre sessions and crisp April evenings in the hills.
              </p>
            </div>
          );

          // Transparent Weather Card (No Background Fill, Crisp Thin Red Border Only)
          const weatherCard = (
            <div className="bg-transparent text-charcoal border border-signal p-2.5 sm:p-4 flex-1 flex flex-col justify-between gap-2 sm:gap-3 hover:border-signal-bright transition-colors">
              <div className="flex items-start justify-between gap-1.5 sm:gap-2 border-b border-signal/30 pb-2">
                <div className="min-w-0">
                  <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-signal block">
                    LIVE WEATHER · 6-DAY OUTLOOK
                  </span>
                  <h3 className="font-body text-[1rem] sm:text-sm font-bold text-charcoal leading-tight mt-0.5 truncate">
                    Villanueva del Trabuco, Malaga
                  </h3>
                  <p className="font-mono text-[0.85rem] sm:text-[0.6875rem] text-charcoal/65 mt-0.5 tabular-nums">
                    Local time: {localClock} CET
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void fetchWeather()}
                  disabled={weatherLoading}
                  aria-label="Refresh weather forecast for Villanueva del Trabuco"
                  className="inline-flex items-center gap-1 border border-charcoal/30 bg-transparent px-1.5 sm:px-2.5 py-1 font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-charcoal hover:bg-signal hover:border-signal hover:text-paper transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <RefreshCw
                    className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${weatherLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Update</span>
                </button>
              </div>

              {weather && weather.forecast.length > 0 && activeDay ? (
                <div className="flex flex-col gap-2 sm:gap-2.5 flex-1 justify-between">
                  {/* Clickable 6-Day Date Strip Across Top — Transparent except selected day */}
                  <div
                    role="tablist"
                    aria-label="Select forecast day"
                    className="grid grid-cols-6 divide-x divide-signal/35 border border-signal bg-transparent select-none"
                  >
                    {weather.forecast.map((day, idx) => {
                      const isCurrent = idx === activeDayIndex;
                      return (
                        <button
                          key={`date-${day.date}`}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          onClick={() => slideDay(idx)}
                          className={`px-0.5 py-1 sm:py-1.5 text-center font-mono text-[0.75rem] sm:text-[0.625rem] font-bold uppercase tracking-tight leading-tight transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-signal text-paper'
                              : 'text-charcoal/80 bg-transparent hover:bg-signal/10 hover:text-charcoal'
                          }`}
                        >
                          {day.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive Single-Day Slider — Transparent Background, Thin Red Border Only */}
                  <div
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Daily weather forecast slider"
                    onPointerDown={handleWeatherPointerDown}
                    onPointerUp={handleWeatherPointerUp}
                    className="relative flex-1 min-h-[7.5rem] sm:min-h-[8.5rem] border border-signal bg-transparent px-2 sm:px-3 py-2.5 sm:py-3.5 flex items-center justify-between gap-1.5 sm:gap-2 overflow-hidden select-none touch-pan-y"
                  >
                    <button
                      type="button"
                      onClick={() => slideDay(activeDayIndex - 1, -1)}
                      aria-label="Previous day forecast"
                      className="z-10 inline-flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center border border-signal/55 bg-transparent text-charcoal hover:bg-signal hover:border-signal hover:text-paper transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </button>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        if (didSwipeRef.current) {
                          didSwipeRef.current = false;
                          return;
                        }
                        slideDay(activeDayIndex + 1, 1);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          slideDay(activeDayIndex + 1, 1);
                        }
                      }}
                      aria-label="Show next day forecast"
                      className="relative flex-1 min-w-0 h-full flex items-center justify-center overflow-hidden cursor-pointer bg-transparent hover:border-signal/30 active:scale-[0.985] transition-transform py-1"
                    >
                      <AnimatePresence initial={false} mode="wait" custom={dayDirection}>
                        <motion.div
                          key={activeDay.date}
                          custom={dayDirection}
                          initial={{ opacity: 0, x: dayDirection * 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: dayDirection * -24 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full flex flex-col items-center text-center gap-1 sm:gap-1.5 px-1"
                        >
                          <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-signal">
                            {activeDay.fullLabel}
                          </span>

                          <div className="flex items-center justify-center gap-2 sm:gap-3">
                            <WeatherConditionIcon
                              code={displayedCode}
                              className="h-6 w-6 sm:h-8 sm:w-8 text-signal shrink-0"
                            />
                            <p className="font-display text-4xl sm:text-5xl text-charcoal leading-none tabular-nums">
                              {displayedTemp}°C
                            </p>
                          </div>

                          <p className="font-body text-[1.05rem] sm:text-sm font-semibold text-charcoal/90 leading-tight">
                            {describeWeather(displayedCode)}
                          </p>

                          <p className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-charcoal/70 tabular-nums">
                            HIGH {activeDay.maxTemp}° · LOW {activeDay.minTemp}°
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <button
                      type="button"
                      onClick={() => slideDay(activeDayIndex + 1, 1)}
                      aria-label="Next day forecast"
                      className="z-10 inline-flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center border border-signal/55 bg-transparent text-charcoal hover:bg-signal hover:border-signal hover:text-paper transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : weatherError ? (
                <p className="font-body text-[0.95rem] sm:text-xs text-charcoal/85 leading-snug">
                  Current forecast is temporarily unavailable. Typical April weather in Villanueva del
                  Trabuco is 17-22°C by day and 9-12°C in the evening hills.
                </p>
              ) : (
                <p className="font-body text-[0.95rem] sm:text-xs text-charcoal/75">
                  Loading live weather forecast for Villanueva del Trabuco...
                </p>
              )}
            </div>
          );

          const renderPointerCallout = (arrowSide: 'left' | 'right') => (
            <div
              className={`flex ${
                arrowSide === 'right' ? 'flex-row-reverse text-left' : 'flex-row text-left'
              } items-center justify-start gap-2 sm:gap-3.5 pt-1 px-0.5 sm:px-2`}
            >
              <div
                aria-hidden="true"
                className="shrink-0 select-none flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 28 28"
                  className={`w-8 h-8 sm:w-10 sm:h-10 drop-shadow-[0_3px_6px_rgba(34,33,31,0.22)] ${
                    arrowSide === 'right' ? '-scale-x-100 -rotate-[28deg]' : '-rotate-[28deg]'
                  }`}
                >
                  <path
                    d="M4 3 L11 23 L14.5 16.5 L22 14 L4 3 Z"
                    fill="#B82419"
                    stroke="#22211F"
                    strokeWidth="2.1"
                    strokeLinejoin="miter"
                  />
                  <path
                    d="M14.5 16.5 L20.5 22.5"
                    stroke="#22211F"
                    strokeWidth="2.6"
                    strokeLinecap="square"
                  />
                </svg>
              </div>

              <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                <span className="font-mono text-[0.8rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal">
                  LIVE WEATHER WINDOW · {VENUE_TOWN}
                </span>
                <p className="font-display text-lg sm:text-xl md:text-2xl tracking-wide text-charcoal uppercase leading-tight">
                  CHECK THE 6-DAY FORECAST BEFORE PACKING
                </p>
                <p className="font-body text-[1.0625rem] sm:text-xs text-charcoal/80 leading-snug">
                  Tap any day or arrow in the red-framed forecast box to preview daily temperatures at {VENUE_NAME}.
                </p>
              </div>
            </div>
          );

          const statusLabel = allPacked
            ? 'ALL 6 PACKED'
            : !isSuitcaseOpen
              ? packedCount === 0
                ? 'TAP TO OPEN'
                : `CLOSED · ${packedCount}/${totalCount}`
              : packedCount === 0
                ? 'EMPTY · CHECK LIST'
                : `${packedCount}/${totalCount} INSIDE`;

          const statusNote = recentActionNote
            ? recentActionNote
            : allPacked
              ? 'Ready! Tap suitcase to close.'
              : 'Check items to pack suitcase or tap it.';

          // Frameless Interactive Suitcase (Square aspect matches trimmed sticker so zero empty margin & zero overlap)
          const renderSuitcaseButton = (sizeClass: string) => (
            <button
              type="button"
              onClick={() => setIsSuitcaseOpen((prev) => !prev)}
              aria-label={
                isSuitcaseOpen
                  ? 'Close suitcase view'
                  : 'Open suitcase to see packed essentials'
              }
              aria-expanded={isSuitcaseOpen}
              className={`group relative ${sizeClass} aspect-square cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-signal`}
            >
              <AnimatePresence mode="wait">
                {!isSuitcaseOpen ? (
                  <motion.div
                    key="suitcase-closed"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={ASSETS.stickerSuitcaseClosed}
                      alt="Closed vintage travel suitcase"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(34,33,31,0.22)] group-hover:scale-[1.03] transition-transform"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="suitcase-open"
                    initial={{ opacity: 0, scale: 0.94, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.24 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={ASSETS.stickerSuitcaseEmpty}
                      alt="Open empty vintage suitcase"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(34,33,31,0.22)]"
                    />

                    {/* Dynamically dropped packing item stickers layered neatly inside the open suitcase */}
                    <AnimatePresence>
                      {checkedIds.flatMap((id) => {
                        const group = PACKING_STICKER_MAP[id];
                        if (!group) return [];
                        return group.items.map((itemSticker, itemIdx) => (
                          <motion.img
                            key={`${id}-${itemSticker.key}`}
                            src={itemSticker.src}
                            alt=""
                            aria-hidden="true"
                            initial={{
                              opacity: 0,
                              y: -36,
                              scale: 1.3,
                              rotate: itemSticker.rotate - 10,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              rotate: itemSticker.rotate,
                            }}
                            exit={{ opacity: 0, y: -20, scale: 0.65 }}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 21,
                              delay: itemIdx * 0.08,
                            }}
                            className={`absolute pointer-events-none object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)] ${itemSticker.trayClass}`}
                          />
                        ));
                      })}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );

          const renderSuitcaseWidget = () => (
            <div className="flex flex-col items-center text-center gap-1.5 min-w-0">
              {renderSuitcaseButton('w-full max-w-[14.5rem] sm:max-w-[10.5rem]')}

              <span className="inline-block bg-charcoal text-paper px-1.5 py-0.5 font-mono text-[0.75rem] sm:text-[0.6rem] font-bold uppercase tracking-wider">
                {statusLabel}
              </span>

              <p className="font-body text-[0.9rem] sm:text-[0.6875rem] text-charcoal/75 leading-tight px-0.5">
                {statusNote}
              </p>
            </div>
          );

          const renderChecklistItems = (singleColumn: boolean) => (
            <div className={singleColumn ? 'flex flex-col gap-1.5' : 'grid grid-cols-2 gap-2 sm:gap-2.5'}>
              {PACKING_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`text-left border p-2 sm:p-2.5 flex items-start gap-2 transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-paper-dim border-signal text-charcoal/70 shadow-[2px_2px_0_#B82419]'
                        : 'bg-paper-bright border-charcoal hover:border-signal text-charcoal shadow-[2px_2px_0_#22211F]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 border inline-flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-signal border-signal text-paper'
                          : 'border-charcoal/45 bg-paper'
                      }`}
                    >
                      {isChecked && <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />}
                    </span>
                    <span
                      className={`font-body text-[1rem] sm:text-xs font-semibold leading-snug ${
                        isChecked ? 'line-through' : ''
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          );

          const checklistBlock = (isMobile: boolean) => (
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center justify-between gap-1.5 sm:gap-2 border-b border-charcoal/20 pb-1.5 sm:pb-2">
                <h3 className="font-display text-xl sm:text-2xl tracking-wide text-charcoal uppercase truncate">
                  Packing &amp; Good to Know
                </h3>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-signal tabular-nums">
                    {packedCount} / {totalCount} PACKED
                  </span>
                  {packedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="inline-flex items-center gap-1 border border-charcoal/35 px-1.5 sm:px-2 py-0.5 font-mono text-[0.8rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-paper cursor-pointer"
                    >
                      <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-charcoal/15 overflow-hidden">
                <div
                  className="h-full bg-signal transition-all duration-300"
                  style={{ width: `${(packedCount / totalCount) * 100}%` }}
                />
              </div>

              {isMobile ? (
                /* Mobile: Frameless smaller suitcase centered vertically Left | Single-column vertical checklist Right */
                <div className="grid grid-cols-12 gap-2.5 items-center pt-1">
                  <div className="col-span-5 flex items-center justify-center">
                    {renderSuitcaseWidget()}
                  </div>
                  <div className="col-span-7 min-w-0">
                    {renderChecklistItems(true)}
                  </div>
                </div>
              ) : (
                /* Desktop: Frameless suitcase Left + status/description Right ON TOP | 2-column checklist BELOW */
                <div className="flex flex-col gap-3 pt-1">
                  <div className="flex flex-row items-center gap-5 px-2">
                    <div className="w-[10.5rem] shrink-0 flex items-center justify-center">
                      {renderSuitcaseButton('w-full')}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col items-start gap-1.5 text-left">
                      <span className="inline-block bg-charcoal text-paper px-2 py-0.5 font-mono text-[0.625rem] font-bold uppercase tracking-wider">
                        {statusLabel}
                      </span>

                      <h4 className="font-display text-xl lg:text-2xl tracking-wide text-charcoal uppercase leading-tight">
                        {allPacked
                          ? 'Suitcase Packed for Andalusia'
                          : isSuitcaseOpen
                            ? 'Pack Your Youth Exchange Kit'
                            : 'Tap Suitcase to Pack Essentials'}
                      </h4>

                      <p className="font-body text-xs text-charcoal/80 leading-snug">
                        {recentActionNote ? (
                          <strong className="font-semibold text-signal">{recentActionNote} </strong>
                        ) : null}
                        {allPacked
                          ? 'All six checklist essentials are inside. Tap the suitcase anytime to close it for departure.'
                          : 'Click the suitcase to open it or check items below to drop warm layers, trail shoes, travel IDs, and cultural night keepsakes straight inside.'}
                      </p>
                    </div>
                  </div>
                  {renderChecklistItems(false)}
                </div>
              )}
            </div>
          );

          return (
            <>
              {/* Mobile Layout (< sm): Heading -> [Pointer Callout Left + Mirrored Arrow | Weather Right] -> [Frameless Suitcase Left | Vertical List Right] */}
              <div className="flex flex-col gap-4 pt-2 sm:hidden">
                {headingBlock}
                <div className="grid grid-cols-12 gap-2.5 items-center">
                  <div className="col-span-5 min-w-0">
                    {renderPointerCallout('right')}
                  </div>
                  <div className="col-span-7 min-w-0 flex flex-col">
                    {weatherCard}
                  </div>
                </div>
                {checklistBlock(true)}
              </div>

              {/* Desktop Layout (>= sm): 2 Columns */}
              <div className="hidden sm:grid sm:grid-cols-12 gap-5 items-stretch">
                <div className="col-span-5 flex flex-col gap-3.5 justify-between min-w-0">
                  {headingBlock}
                  {weatherCard}
                </div>
                <div className="col-span-7 flex flex-col gap-4 justify-end min-w-0">
                  {checklistBlock(false)}
                  {renderPointerCallout('left')}
                </div>
              </div>
            </>
          );
        })()}
      </div>
    </section>
  );
}

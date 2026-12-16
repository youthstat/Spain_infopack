import { Check, RefreshCw, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { PACKING_ITEMS, VENUE_NAME, VENUE_TOWN } from '../../data/infopackData';

const STORAGE_KEY = 'voices_in_action_packing_v1';

// Villanueva del Trabuco (Albergue Cien Canos) live current + multi-day forecast
const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=37.0289&longitude=-4.3375&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=6&timezone=Europe%2FMadrid';

interface DailyForecast {
  date: string;
  label: string;
  weatherCode: number;
  minTemp: number;
  maxTemp: number;
}

interface WeatherState {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  minTemp: number | null;
  maxTemp: number | null;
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

function formatDayShort(dateStr: string, index: number): string {
  if (index === 0) return 'Today';
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric' }).format(parsed);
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

  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<boolean>(false);
  const [localClock, setLocalClock] = useState<string>(formatMadridClock);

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
        weatherCode: Number(codes[idx] ?? current.weather_code ?? 0),
        minTemp: Math.round(Number(mins[idx] ?? current.temperature_2m)),
        maxTemp: Math.round(Number(maxs[idx] ?? current.temperature_2m)),
      }));

      setWeather({
        temperature: Math.round(current.temperature_2m),
        apparentTemperature: Math.round(current.apparent_temperature),
        humidity: Math.round(current.relative_humidity_2m),
        windSpeed: Math.round(current.wind_speed_10m),
        weatherCode: Number(current.weather_code ?? 0),
        isDay: Number(current.is_day ?? 1) === 1,
        minTemp: forecast[0] ? forecast[0].minTemp : null,
        maxTemp: forecast[0] ? forecast[0].maxTemp : null,
        forecast,
      });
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
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const packedCount = checkedIds.length;
  const totalCount = PACKING_ITEMS.length;

  return (
    <section
      id="good-to-know"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/20 pb-2">
          <span className="mono-kicker text-signal whitespace-nowrap">
            GOOD TO KNOW · PACKING &amp; WEATHER
          </span>
          <span className="mono-kicker text-charcoal/75 whitespace-nowrap">
            {VENUE_TOWN} · CHECKLIST
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Heading + Extended Live & Multi-Day Weather Window */}
          <div className="md:col-span-5 flex flex-col gap-3.5 justify-between">
            <div>
              <h2 className="poster-section-title text-charcoal">
                GOOD TO <span className="text-signal">KNOW</span>
              </h2>
              <p className="editorial-slogan text-2xl text-charcoal/85 mt-1">
                live forecast and packing essentials
              </p>
              <p className="font-body text-[0.875rem] leading-snug text-charcoal/85 mt-2 text-pretty">
                Track the live forecast for{' '}
                <strong className="font-bold text-signal">Villanueva del Trabuco, Malaga Province</strong>{' '}
                and pack smartly for theatre sessions and crisp April evenings in the hills.
              </p>
            </div>

            {/* Extended Multi-Day Weather Window */}
            <div className="border border-charcoal/30 bg-paper-bright p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2 border-b border-charcoal/20 pb-2.5">
                <div className="min-w-0">
                  <span className="mono-kicker text-signal block">
                    LIVE WEATHER · 6-DAY OUTLOOK
                  </span>
                  <h3 className="font-body text-sm font-bold text-charcoal mt-0.5 leading-tight">
                    Villanueva del Trabuco, Malaga
                  </h3>
                  <p className="font-mono text-[0.6875rem] text-charcoal/70 mt-0.5 tabular-nums">
                    Local time: {localClock} CET
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void fetchWeather()}
                  disabled={weatherLoading}
                  aria-label="Refresh weather forecast for Villanueva del Trabuco"
                  className="inline-flex items-center gap-1 border border-charcoal/35 bg-paper px-2.5 py-1 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-paper transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${weatherLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Update</span>
                </button>
              </div>

              {weather ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-4xl text-charcoal leading-none tabular-nums">
                        {weather.temperature}°C
                      </p>
                      <p className="mono-kicker text-signal mt-1">
                        {describeWeather(weather.weatherCode)}
                      </p>
                    </div>

                    {weather.minTemp !== null && weather.maxTemp !== null && (
                      <div className="text-right font-mono text-[0.6875rem] font-bold text-charcoal/80 leading-tight tabular-nums">
                        <p>HIGH {weather.maxTemp}°C</p>
                        <p>LOW {weather.minTemp}°C</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-y border-charcoal/20 py-2 text-[0.6875rem] tabular-nums">
                    <div>
                      <span className="mono-kicker text-charcoal/65 block">FEELS LIKE</span>
                      <span className="font-mono text-xs font-bold text-charcoal">
                        {weather.apparentTemperature}°C
                      </span>
                    </div>

                    <div>
                      <span className="mono-kicker text-charcoal/65 block">WIND</span>
                      <span className="font-mono text-xs font-bold text-charcoal">
                        {weather.windSpeed} km/h
                      </span>
                    </div>

                    <div>
                      <span className="mono-kicker text-charcoal/65 block">HUMIDITY</span>
                      <span className="font-mono text-xs font-bold text-charcoal">
                        {weather.humidity}%
                      </span>
                    </div>
                  </div>

                  {/* Multi-Day Available Forecast Strip */}
                  {weather.forecast.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      <span className="mono-kicker text-charcoal/70">NEXT AVAILABLE DAYS</span>
                      <div className="divide-y divide-charcoal/15 border border-charcoal/20 bg-paper">
                        {weather.forecast.map((day) => (
                          <div
                            key={day.date}
                            className="px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs tabular-nums"
                          >
                            <span className="font-mono text-[0.6875rem] font-bold uppercase text-charcoal w-16 shrink-0">
                              {day.label}
                            </span>
                            <span className="font-body text-[0.75rem] text-charcoal/75 truncate flex-1">
                              {describeWeather(day.weatherCode)}
                            </span>
                            <span className="font-mono text-[0.6875rem] font-bold text-charcoal shrink-0">
                              <span className="text-signal">{day.maxTemp}°</span> / {day.minTemp}°
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : weatherError ? (
                <p className="font-body text-xs text-charcoal/85 leading-snug">
                  Current forecast is temporarily unavailable. Typical April weather in Villanueva del
                  Trabuco is 17-22°C by day and 9-12°C in the evening hills.
                </p>
              ) : (
                <p className="font-body text-xs text-charcoal/80">
                  Loading live weather forecast for Villanueva del Trabuco...
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Packing & Good to Know + Mirrored Sticker Arrow Callout */}
          <div className="md:col-span-7 flex flex-col gap-3 justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-charcoal/20 pb-2">
                <h3 className="font-display text-2xl tracking-wide text-charcoal uppercase truncate">
                  Packing &amp; Good to Know
                </h3>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-signal tabular-nums">
                    {packedCount} / {totalCount} PACKED
                  </span>
                  {packedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="inline-flex items-center gap-1 border border-charcoal/35 px-2 py-0.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-paper cursor-pointer"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PACKING_ITEMS.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={isChecked}
                      className={`text-left border p-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-paper-dim border-signal text-charcoal/70'
                          : 'bg-paper-bright border-charcoal/25 hover:border-charcoal text-charcoal'
                      }`}
                    >
                      <span
                        className={`mt-0.5 h-4 w-4 border inline-flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-signal border-signal text-paper'
                            : 'border-charcoal/45 bg-paper'
                        }`}
                      >
                        {isChecked && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                      <span
                        className={`font-body text-xs font-semibold leading-snug ${
                          isChecked ? 'line-through' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mirrored Die-Cut Arrow Sticker Pointing to Packing & Good to Know + Venue Tag */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 px-2">
              <div className="flex flex-col gap-1 text-center sm:text-left">
                <span className="mono-kicker text-signal">READY FOR DEPARTURE</span>
                <p className="font-display text-xl md:text-2xl tracking-wide text-charcoal uppercase leading-tight">
                  {VENUE_NAME} · {VENUE_TOWN}
                </p>
                <p className="editorial-slogan text-xl text-charcoal/80">
                  pack for hillside mornings &amp; creative evenings
                </p>
              </div>

              {/* Horizontally Mirrored Bold Die-Cut Zine Arrow Sticker Pointing Upward Toward Checklist */}
              <div
                aria-hidden="true"
                className="shrink-0 select-none flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 180 140"
                  className="w-32 sm:w-36 md:w-40 h-auto drop-shadow-[0_6px_12px_rgba(34,33,31,0.22)] -scale-x-100"
                >
                  {/* Cream Die-Cut Sticker Outline */}
                  <path
                    d="M 28 118 C 32 76, 62 54, 114 46 L 104 22 L 158 38 L 122 84 L 116 64 C 76 70, 52 88, 52 122 Z"
                    fill="#F5F1E8"
                    stroke="#F5F1E8"
                    strokeWidth="12"
                    strokeLinejoin="round"
                  />
                  {/* Charcoal Body */}
                  <path
                    d="M 28 118 C 32 76, 62 54, 114 46 L 104 22 L 158 38 L 122 84 L 116 64 C 76 70, 52 88, 52 122 Z"
                    fill="#22211F"
                    stroke="#22211F"
                    strokeWidth="2"
                    strokeLinejoin="miter"
                  />
                  {/* Signal Red Arrowhead Accent */}
                  <path
                    d="M 104 22 L 158 38 L 122 84 L 118 54 Z"
                    fill="#B82419"
                  />
                  {/* Sketch Motion Lines */}
                  <path
                    d="M 18 96 L 10 90 M 24 72 L 14 62 M 44 50 L 36 38"
                    fill="none"
                    stroke="#B82419"
                    strokeWidth="3.5"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Maximize2, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../../data/infopackData';

export type MapProjectFn = (
  origXPercent: number,
  origYPercent: number,
) => {
  left: string;
  top: string;
  x: number;
  y: number;
};

interface AndalusiaMapFrameProps {
  locked?: boolean;
  expandable?: boolean;
  modalTitle?: string;
  initialZoom?: number;
  initialCenter?: { x: number; y: number };
  className?: string;
  children?: (project: MapProjectFn) => ReactNode;
}

// Strict safe viewport rectangle in normalized [0..1] full-image coordinates where 0 white margins exist
const SAFE_MIN_X = 0.22;
const SAFE_MAX_X = 0.82;
const SAFE_MIN_Y = 0.24;
const SAFE_MAX_Y = 0.84;

const MIN_ZOOM = 2.05;
const LOCKED_ZOOM = 2.26;
const DEFAULT_ZOOM = 2.34;
const MODAL_DEFAULT_ZOOM = 2.55;
const MAX_ZOOM = 4.6;

const DEFAULT_CENTER = { x: 0.49, y: 0.575 };

function clampCenter(cx: number, cy: number, zoom: number) {
  const halfSpan = 0.5 / zoom;
  const minCX = SAFE_MIN_X + halfSpan;
  const maxCX = SAFE_MAX_X - halfSpan;
  const minCY = SAFE_MIN_Y + halfSpan;
  const maxCY = SAFE_MAX_Y - halfSpan;

  return {
    x: minCX >= maxCX ? (SAFE_MIN_X + SAFE_MAX_X) / 2 : Math.min(maxCX, Math.max(minCX, cx)),
    y: minCY >= maxCY ? (SAFE_MIN_Y + SAFE_MAX_Y) / 2 : Math.min(maxCY, Math.max(minCY, cy)),
  };
}

interface MapViewportProps {
  locked: boolean;
  initialZoom: number;
  initialCenter: { x: number; y: number };
  className?: string;
  isModal?: boolean;
  onExpand?: () => void;
  children?: (project: MapProjectFn) => ReactNode;
}

function MapViewport({
  locked,
  initialZoom,
  initialCenter,
  className = '',
  isModal = false,
  onExpand,
  children,
}: MapViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef<Map<number, { clientX: number; clientY: number }>>(new Map());
  const dragStateRef = useRef<{
    active: boolean;
    startClientX: number;
    startClientY: number;
    startCenterX: number;
    startCenterY: number;
  }>({
    active: false,
    startClientX: 0,
    startClientY: 0,
    startCenterX: initialCenter.x,
    startCenterY: initialCenter.y,
  });
  const pinchStateRef = useRef<{
    startDist: number;
    startZoom: number;
  } | null>(null);

  const [zoom, setZoom] = useState<number>(initialZoom);
  const [center, setCenter] = useState<{ x: number; y: number }>(() =>
    clampCenter(initialCenter.x, initialCenter.y, initialZoom),
  );
  const [isInteracting, setIsInteracting] = useState(false);

  const activeZoom = locked ? initialZoom : zoom;
  const activeCenter = locked
    ? clampCenter(initialCenter.x, initialCenter.y, initialZoom)
    : center;

  const getPinchDist = () => {
    const pts = Array.from(pointersRef.current.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].clientX - pts[1].clientX, pts[0].clientY - pts[1].clientY);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (locked) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;

    pointersRef.current.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }

    if (pointersRef.current.size === 1) {
      dragStateRef.current = {
        active: true,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startCenterX: activeCenter.x,
        startCenterY: activeCenter.y,
      };
      pinchStateRef.current = null;
      setIsInteracting(true);
    } else if (pointersRef.current.size === 2) {
      dragStateRef.current.active = false;
      const dist = getPinchDist();
      if (dist > 0) {
        pinchStateRef.current = {
          startDist: dist,
          startZoom: activeZoom,
        };
      }
      setIsInteracting(true);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (locked || !pointersRef.current.has(e.pointerId) || !containerRef.current) return;
    pointersRef.current.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });

    if (pointersRef.current.size === 2 && pinchStateRef.current) {
      const dist = getPinchDist();
      if (dist > 0) {
        const nextZoom = Math.min(
          MAX_ZOOM,
          Math.max(
            MIN_ZOOM,
            Number(((pinchStateRef.current.startZoom * dist) / pinchStateRef.current.startDist).toFixed(2)),
          ),
        );
        setZoom(nextZoom);
        setCenter((prevCenter) => clampCenter(prevCenter.x, prevCenter.y, nextZoom));
      }
      return;
    }

    const drag = dragStateRef.current;
    if (!drag.active || pointersRef.current.size !== 1) return;

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;

    const deltaNormX = dx / (rect.width * activeZoom);
    const deltaNormY = dy / (rect.height * activeZoom);

    setCenter(clampCenter(drag.startCenterX - deltaNormX, drag.startCenterY - deltaNormY, activeZoom));
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.delete(e.pointerId);

    if (pointersRef.current.size === 1) {
      const remaining = Array.from(pointersRef.current.values())[0];
      pinchStateRef.current = null;
      dragStateRef.current = {
        active: true,
        startClientX: remaining.clientX,
        startClientY: remaining.clientY,
        startCenterX: activeCenter.x,
        startCenterY: activeCenter.y,
      };
    } else if (pointersRef.current.size === 0) {
      dragStateRef.current.active = false;
      pinchStateRef.current = null;
      setIsInteracting(false);
    }
  };

  const adjustZoom = (delta: number) => {
    if (locked) return;
    setZoom((prevZoom) => {
      const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prevZoom + delta).toFixed(2))));
      setCenter((prevCenter) => clampCenter(prevCenter.x, prevCenter.y, nextZoom));
      return nextZoom;
    });
  };

  const resetView = () => {
    if (locked) return;
    setZoom(initialZoom);
    setCenter(clampCenter(initialCenter.x, initialCenter.y, initialZoom));
  };

  const project: MapProjectFn = (origXPercent: number, origYPercent: number) => {
    const x = 50 + (origXPercent - activeCenter.x * 100) * activeZoom;
    const y = 50 + (origYPercent - activeCenter.y * 100) * activeZoom;
    return {
      left: `${x}%`,
      top: `${y}%`,
      x,
      y,
    };
  };

  const translateXPercent = 50 - activeCenter.x * 100 * activeZoom;
  const translateYPercent = 50 - activeCenter.y * 100 * activeZoom;

  const btnSizeClass = isModal ? 'h-8 w-8 sm:h-9 sm:w-9' : 'h-6 w-6';
  const iconSizeClass = isModal ? 'h-4 w-4' : 'h-3 w-3';

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`relative w-full aspect-[4/3] overflow-hidden border border-charcoal/30 bg-[#0B4A6E] select-none ${
        locked
          ? 'cursor-default'
          : isInteracting
            ? 'cursor-grabbing touch-none'
            : 'cursor-grab touch-none'
      } ${className}`}
    >
      {/* Map Stage clamped strictly inside zero-white bounds */}
      <div
        style={{
          transformOrigin: '0% 0%',
          transform: `translate3d(${translateXPercent}%, ${translateYPercent}%, 0) scale(${activeZoom})`,
        }}
        className={`relative w-full h-full ${
          isInteracting ? '' : 'transition-transform duration-300 ease-out'
        }`}
      >
        <img
          src={ASSETS.andalusiaMap}
          alt="Topographic relief map of Andalusia in southern Spain bordering the Mediterranean Sea"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-center block pointer-events-none select-none"
        />

        {/* Animated Mediterranean Sea Currents & Wave Glint */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[63%] bottom-[8%] pointer-events-none overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, rgba(0,0,0,0.9) 65%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, rgba(0,0,0,0.9) 65%, transparent 100%)',
          }}
        >
          <div
            className="absolute inset-0 animate-sea-shimmer opacity-40 mix-blend-screen"
            style={{
              backgroundImage:
                'linear-gradient(112deg, transparent 0%, rgba(165,243,252,0.18) 22%, transparent 38%, rgba(186,230,253,0.22) 60%, transparent 78%)',
            }}
          />
          <svg
            viewBox="0 0 800 180"
            preserveAspectRatio="none"
            className="w-[116%] -left-[8%] h-full relative animate-sea-swell opacity-45"
          >
            <path
              d="M0 44 Q 90 32, 180 44 T 360 44 T 540 44 T 720 44 T 800 44"
              fill="none"
              stroke="rgba(224,242,254,0.65)"
              strokeWidth="1.4"
              strokeDasharray="18 24"
            />
            <path
              d="M20 76 Q 115 64, 210 76 T 400 76 T 590 76 T 780 76"
              fill="none"
              stroke="rgba(165,243,252,0.55)"
              strokeWidth="1.3"
              strokeDasharray="24 22"
            />
            <path
              d="M-10 112 Q 85 100, 185 112 T 375 112 T 565 112 T 755 112"
              fill="none"
              stroke="rgba(224,242,254,0.45)"
              strokeWidth="1.2"
              strokeDasharray="14 28"
            />
          </svg>
        </div>
      </div>

      {/* Subtle Geographic Context Tags */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2.5">
          <span className="font-mono text-[0.42rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper bg-charcoal/80 px-1 sm:px-2 py-0.5 border border-paper/25">
            {locked ? 'Mainland Spain · Andalusia' : 'Drag or Pinch to Zoom'}
          </span>
        </div>

        <div className="absolute bottom-1.5 sm:bottom-2 right-1.5 sm:right-2.5">
          <span className="font-mono text-[0.42rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/95 bg-marine-deep/85 px-1 sm:px-2 py-0.5 border border-paper/25">
            Mediterranean Sea
          </span>
        </div>
      </div>

      {/* Top-Right Controls: Zoom / Reset (when unlocked) + Expand Button */}
      {(!locked || onExpand) && (
        <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2.5 z-30 flex items-center gap-1">
          {!locked && (
            <>
              <button
                type="button"
                onClick={() => adjustZoom(0.4)}
                aria-label="Zoom in map"
                title="Zoom in"
                className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/85 text-paper border border-paper/35 hover:bg-signal transition-colors cursor-pointer`}
              >
                <Plus className={iconSizeClass} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(-0.4)}
                aria-label="Zoom out map"
                title="Zoom out"
                className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/85 text-paper border border-paper/35 hover:bg-signal transition-colors cursor-pointer`}
              >
                <Minus className={iconSizeClass} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetView}
                aria-label="Reset map view"
                title="Reset map view"
                className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/85 text-paper border border-paper/35 hover:bg-marine transition-colors cursor-pointer`}
              >
                <RotateCcw className={iconSizeClass} aria-hidden="true" />
              </button>
            </>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Expand map to zoom closer"
              title="Expand map"
              className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/85 text-paper border border-paper/35 hover:bg-signal transition-colors cursor-pointer`}
            >
              <Maximize2 className={iconSizeClass} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Native-scale Projected Interactive Markers */}
      <div className="absolute inset-0 z-20 pointer-events-none">{children?.(project)}</div>
    </div>
  );
}

export function AndalusiaMapFrame({
  locked = false,
  expandable = true,
  modalTitle = 'Interactive Map · Andalusia',
  initialZoom,
  initialCenter,
  className = '',
  children,
}: AndalusiaMapFrameProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const baseZoom = initialZoom ?? (locked ? LOCKED_ZOOM : DEFAULT_ZOOM);
  const baseCenter = initialCenter ?? DEFAULT_CENTER;

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExpanded]);

  return (
    <>
      <MapViewport
        locked={locked}
        initialZoom={baseZoom}
        initialCenter={baseCenter}
        className={className}
        onExpand={expandable ? () => setIsExpanded(true) : undefined}
      >
        {children}
      </MapViewport>

      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalTitle}
          className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-3 sm:p-5"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-charcoal border border-paper/40 p-2.5 sm:p-4 flex flex-col gap-2 sm:gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-paper/20 pb-2">
              <span className="font-mono text-[0.75rem] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-paper truncate">
                {modalTitle}
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Close expanded map"
                className="h-8 w-8 inline-flex items-center justify-center bg-signal text-paper hover:bg-signal-dark transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <MapViewport
              locked={false}
              initialZoom={MODAL_DEFAULT_ZOOM}
              initialCenter={baseCenter}
              className="aspect-[4/3]"
              isModal
            >
              {children}
            </MapViewport>

            <p className="font-mono text-[0.6875rem] sm:text-[0.6875rem] uppercase tracking-[0.08em] text-paper/75 text-center">
              Pinch with two fingers or tap + / - to zoom closer · Drag to explore
            </p>
          </div>
        </div>
      )}
    </>
  );
}

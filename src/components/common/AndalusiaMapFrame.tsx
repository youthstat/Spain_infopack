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

export interface MapPreset {
  id: string;
  label: string;
  zoom: number;
  center: { x: number; y: number };
}

export interface MapBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface AndalusiaMapFrameProps {
  imageSrc?: string;
  imageAlt?: string;
  zoomImageSrc?: string;
  zoomImageAlt?: string;
  zoomSwitchThreshold?: number;
  closeupImageSrc?: string;
  closeupImageAlt?: string;
  closeupMode?: boolean;
  onResetMap?: () => void;
  modalImageSrc?: string;
  modalImageAlt?: string;
  locked?: boolean;
  expandable?: boolean;
  tapToExpand?: boolean;
  modalTitle?: string;
  modalHint?: string;
  minZoom?: number;
  maxZoom?: number;
  initialZoom?: number;
  initialCenter?: { x: number; y: number };
  modalInitialZoom?: number;
  modalPresets?: readonly MapPreset[];
  safeBounds?: MapBounds;
  hideCornerTags?: boolean;
  expandButtonPosition?: 'top-left' | 'bottom-right';
  externalOpenRequest?: { presetId?: string; nonce: number } | null;
  inlinePresetRequest?: { presetId?: string; nonce: number } | null;
  onZoomChange?: (zoom: number) => void;
  bottomLeftOverlay?: ReactNode;
  className?: string;
  children?: (project: MapProjectFn) => ReactNode;
}

// Strict safe viewport rectangle in normalized [0..1] full-image coordinates where 0 white margins exist
const DEFAULT_SAFE_BOUNDS: MapBounds = {
  minX: 0.22,
  maxX: 0.82,
  minY: 0.24,
  maxY: 0.84,
};

const DEFAULT_MIN_ZOOM = 2.05;
const LOCKED_ZOOM = 2.25;
const DEFAULT_ZOOM = 2.28;
const MODAL_DEFAULT_ZOOM = 2.7;
const DEFAULT_MAX_ZOOM = 5.5;

const DEFAULT_CENTER = { x: 0.488, y: 0.578 };

function clampCenter(cx: number, cy: number, zoom: number, bounds: MapBounds) {
  const halfSpan = 0.5 / zoom;
  const minCX = bounds.minX + halfSpan;
  const maxCX = bounds.maxX - halfSpan;
  const minCY = bounds.minY + halfSpan;
  const maxCY = bounds.maxY - halfSpan;

  return {
    x: minCX >= maxCX ? (bounds.minX + bounds.maxX) / 2 : Math.min(maxCX, Math.max(minCX, cx)),
    y: minCY >= maxCY ? (bounds.minY + bounds.maxY) / 2 : Math.min(maxCY, Math.max(minCY, cy)),
  };
}

interface MapViewportProps {
  imageSrc: string;
  imageAlt: string;
  zoomImageSrc?: string;
  zoomImageAlt?: string;
  zoomSwitchThreshold?: number;
  closeupImageSrc?: string;
  closeupImageAlt?: string;
  closeupMode?: boolean;
  onResetMap?: () => void;
  locked: boolean;
  minZoom: number;
  maxZoom: number;
  initialZoom: number;
  initialCenter: { x: number; y: number };
  safeBounds: MapBounds;
  hideCornerTags: boolean;
  expandButtonPosition: 'top-left' | 'bottom-right';
  activePreset?: { zoom: number; center: { x: number; y: number }; id: string; nonce?: number } | null;
  className?: string;
  isModal?: boolean;
  tapToExpand?: boolean;
  onExpand?: () => void;
  onZoomChange?: (zoom: number) => void;
  bottomLeftOverlay?: ReactNode;
  children?: (project: MapProjectFn) => ReactNode;
}

function MapViewport({
  imageSrc,
  imageAlt,
  zoomImageSrc,
  zoomImageAlt,
  zoomSwitchThreshold = 1.12,
  closeupImageSrc,
  closeupImageAlt,
  closeupMode = false,
  onResetMap,
  locked,
  minZoom,
  maxZoom,
  initialZoom,
  initialCenter,
  safeBounds,
  hideCornerTags,
  expandButtonPosition,
  activePreset,
  className = '',
  isModal = false,
  tapToExpand = false,
  onExpand,
  onZoomChange,
  bottomLeftOverlay,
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
    clampCenter(initialCenter.x, initialCenter.y, initialZoom, safeBounds),
  );
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (!activePreset) return;
    if (!isModal && !activePreset.nonce) return;
    setZoom(activePreset.zoom);
    setCenter(
      clampCenter(activePreset.center.x, activePreset.center.y, activePreset.zoom, safeBounds),
    );
  }, [isModal, activePreset, safeBounds]);

  const activeZoom = locked ? initialZoom : zoom;
  const activeCenter = locked
    ? clampCenter(initialCenter.x, initialCenter.y, initialZoom, safeBounds)
    : center;
  const isDetailedVisible = Boolean(zoomImageSrc && activeZoom > zoomSwitchThreshold);

  useEffect(() => {
    onZoomChange?.(activeZoom);
  }, [activeZoom, onZoomChange]);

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
          maxZoom,
          Math.max(
            minZoom,
            Number(((pinchStateRef.current.startZoom * dist) / pinchStateRef.current.startDist).toFixed(2)),
          ),
        );
        setZoom(nextZoom);
        setCenter((prevCenter) => clampCenter(prevCenter.x, prevCenter.y, nextZoom, safeBounds));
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

    setCenter(
      clampCenter(drag.startCenterX - deltaNormX, drag.startCenterY - deltaNormY, activeZoom, safeBounds),
    );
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
      const nextZoom = Math.min(maxZoom, Math.max(minZoom, Number((prevZoom + delta).toFixed(2))));
      setCenter((prevCenter) => clampCenter(prevCenter.x, prevCenter.y, nextZoom, safeBounds));
      return nextZoom;
    });
  };

  const resetView = () => {
    if (locked) return;
    setZoom(initialZoom);
    setCenter(clampCenter(initialCenter.x, initialCenter.y, initialZoom, safeBounds));
    onResetMap?.();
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

  const btnSizeClass = isModal ? 'h-8 w-8 sm:h-9 sm:w-9' : 'h-7 w-7';
  const iconSizeClass = isModal ? 'h-4 w-4' : 'h-3.5 w-3.5';

  const isAtMinZoom = activeZoom <= minZoom + 0.05;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onDoubleClick={(e) => {
        if (locked) return;
        const target = e.target as HTMLElement;
        if (target.closest('button') || target.closest('a')) return;
        if (isAtMinZoom) {
          adjustZoom(1.2);
        } else {
          resetView();
        }
      }}
      className={`relative w-full ${className.includes('aspect-') ? '' : 'aspect-[4/3]'} overflow-hidden border-2 border-charcoal bg-[#0B4A6E] select-none ${
        tapToExpand && onExpand
          ? 'cursor-pointer'
          : locked
            ? 'cursor-default'
            : isAtMinZoom
              ? 'cursor-zoom-in touch-pan-y'
              : isInteracting
                ? 'cursor-grabbing touch-none'
                : 'cursor-grab touch-none'
      } ${className}`}
    >
      {/* Crisp 3D Relief Map Stage clamped strictly inside safe bounds */}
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
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-center block pointer-events-none select-none contrast-[1.04] saturate-[1.06]"
        />

        {zoomImageSrc && (
          <img
            src={zoomImageSrc}
            alt={zoomImageAlt ?? imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            draggable={false}
            aria-hidden={!isDetailedVisible || closeupMode}
            className={`absolute inset-0 w-full h-full object-cover object-center block pointer-events-none select-none contrast-[1.04] saturate-[1.06] transition-opacity duration-200 ${
              isDetailedVisible && !closeupMode ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {closeupImageSrc && (
          <img
            src={closeupImageSrc}
            alt={closeupImageAlt ?? imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            draggable={false}
            aria-hidden={!closeupMode}
            className={`absolute inset-0 w-full h-full object-cover object-[78%_center] sm:object-center block pointer-events-none select-none contrast-[1.04] saturate-[1.06] transition-opacity duration-250 ${
              closeupMode ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Animated Mediterranean Sea Currents & Wave Glint (legacy map only) */}
        {!hideCornerTags && (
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
        )}
      </div>

      {/* Subtle Crisp Frame Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_20px_rgba(11,43,63,0.25)] z-10"
      />

      {/* Clean Geographic Corner Tags */}
      {!hideCornerTags && (
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute top-2 left-2">
            <span className="font-mono text-[0.5625rem] sm:text-[0.625rem] font-bold uppercase tracking-[0.1em] text-paper bg-charcoal/90 px-2 py-0.5 border border-paper/30 shadow-xs">
              {isModal ? 'Pinch or Use + / - to Zoom' : 'Andalusia 3D Relief'}
            </span>
          </div>

          <div className={`absolute ${tapToExpand && onExpand ? 'bottom-2 left-2' : 'bottom-2 right-2'}`}>
            <span className="font-mono text-[0.5625rem] sm:text-[0.625rem] font-bold uppercase tracking-[0.1em] text-paper bg-marine-deep/90 px-2 py-0.5 border border-paper/30 shadow-xs">
              Mediterranean Sea
            </span>
          </div>
        </div>
      )}

      {/* Full-Map Tap Capture Overlay when tapToExpand is enabled */}
      {tapToExpand && onExpand && (
        <button
          type="button"
          onClick={onExpand}
          aria-label="Tap to expand 3D Andalusia route map and zoom closer"
          className="group absolute inset-0 z-30 cursor-pointer bg-transparent hover:bg-charcoal/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
        >
          <span
            className={`absolute ${
              expandButtonPosition === 'top-left' ? 'top-2.5 left-2.5' : 'bottom-2.5 right-2.5'
            } inline-flex items-center gap-1.5 border-2 border-charcoal bg-charcoal px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[0.75rem] sm:text-xs font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-paper shadow-[3px_3px_0_#B82419] group-hover:bg-signal group-hover:shadow-[3px_3px_0_#22211F] transition-all`}
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Tap Map to Expand &amp; Zoom</span>
          </span>
        </button>
      )}

      {/* Top-Right Controls when not full-overlay tapToExpand */}
      {!tapToExpand && (!locked || onExpand) && (
        <div className="absolute top-2.5 left-2.5 z-30 flex items-center gap-1">
          {!locked && (
            <>
              <button
                type="button"
                onClick={() => adjustZoom(0.6)}
                aria-label="Zoom in map"
                title="Zoom in"
                className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/90 text-paper border border-paper/40 hover:bg-signal transition-colors cursor-pointer`}
              >
                <Plus className={iconSizeClass} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(-0.6)}
                aria-label="Zoom out map"
                title="Zoom out"
                className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/90 text-paper border border-paper/40 hover:bg-signal transition-colors cursor-pointer`}
              >
                <Minus className={iconSizeClass} aria-hidden="true" />
              </button>
              {(!isAtMinZoom || closeupMode) && (
                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Reset map view"
                  title="Reset map view"
                  className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/90 text-paper border border-paper/40 hover:bg-marine transition-colors cursor-pointer`}
                >
                  <RotateCcw className={iconSizeClass} aria-hidden="true" />
                </button>
              )}
              <span className="ml-0.5 bg-charcoal/90 text-paper border border-paper/35 px-1.5 py-0.5 font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold tabular-nums">
                {activeZoom.toFixed(1)}×
              </span>
            </>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Expand map to zoom closer"
              title="Expand map"
              className={`${btnSizeClass} inline-flex items-center justify-center bg-charcoal/90 text-paper border border-paper/40 hover:bg-signal transition-colors cursor-pointer`}
            >
              <Maximize2 className={iconSizeClass} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Bottom-Left Custom Action Overlay inside the map */}
      {bottomLeftOverlay && (
        <div className="absolute bottom-2.5 left-2.5 z-30 flex items-center gap-1.5">
          {bottomLeftOverlay}
        </div>
      )}

      {/* Native-scale Projected Interactive Markers */}
      <div className="absolute inset-0 z-20 pointer-events-none">{children?.(project)}</div>
    </div>
  );
}

export function AndalusiaMapFrame({
  imageSrc = ASSETS.andalusiaMap,
  imageAlt = '3D topographic relief map of Andalusia in southern Spain bordering the Mediterranean Sea',
  zoomImageSrc,
  zoomImageAlt,
  zoomSwitchThreshold = 1.12,
  closeupImageSrc,
  closeupImageAlt,
  closeupMode = false,
  onResetMap,
  modalImageSrc,
  modalImageAlt,
  locked = false,
  expandable = true,
  tapToExpand = false,
  modalTitle = '3D Topographic Map · Andalusia',
  modalHint = 'Pinch with two fingers or tap + / - to zoom closer · Drag to explore the route',
  minZoom = DEFAULT_MIN_ZOOM,
  maxZoom = DEFAULT_MAX_ZOOM,
  initialZoom,
  initialCenter,
  modalInitialZoom = MODAL_DEFAULT_ZOOM,
  modalPresets,
  safeBounds = DEFAULT_SAFE_BOUNDS,
  hideCornerTags = false,
  expandButtonPosition = 'bottom-right',
  externalOpenRequest,
  inlinePresetRequest,
  onZoomChange,
  bottomLeftOverlay,
  className = '',
  children,
}: AndalusiaMapFrameProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    modalPresets?.[0]?.id ?? 'route',
  );
  const [inlineActivePreset, setInlineActivePreset] = useState<{
    id: string;
    zoom: number;
    center: { x: number; y: number };
    nonce: number;
  } | null>(null);

  const baseZoom = initialZoom ?? (locked ? LOCKED_ZOOM : DEFAULT_ZOOM);
  const baseCenter = initialCenter ?? DEFAULT_CENTER;

  useEffect(() => {
    if (!externalOpenRequest || externalOpenRequest.nonce === 0) return;
    if (externalOpenRequest.presetId) {
      setSelectedPresetId(externalOpenRequest.presetId);
    }
    setIsExpanded(true);
  }, [externalOpenRequest]);

  useEffect(() => {
    if (!inlinePresetRequest || inlinePresetRequest.nonce === 0) return;
    const found = modalPresets?.find((p) => p.id === inlinePresetRequest.presetId);
    if (!found) return;
    setInlineActivePreset({
      id: found.id,
      zoom: found.zoom,
      center: found.center,
      nonce: inlinePresetRequest.nonce,
    });
  }, [inlinePresetRequest, modalPresets]);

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

  const activePreset = modalPresets?.find((p) => p.id === selectedPresetId) ?? null;

  return (
    <>
      <MapViewport
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        zoomImageSrc={zoomImageSrc}
        zoomImageAlt={zoomImageAlt}
        zoomSwitchThreshold={zoomSwitchThreshold}
        closeupImageSrc={closeupImageSrc}
        closeupImageAlt={closeupImageAlt}
        closeupMode={closeupMode}
        onResetMap={onResetMap}
        locked={tapToExpand ? true : locked}
        tapToExpand={tapToExpand}
        minZoom={minZoom}
        maxZoom={maxZoom}
        initialZoom={baseZoom}
        initialCenter={baseCenter}
        safeBounds={safeBounds}
        hideCornerTags={hideCornerTags}
        expandButtonPosition={expandButtonPosition}
        activePreset={inlineActivePreset}
        onZoomChange={onZoomChange}
        bottomLeftOverlay={bottomLeftOverlay}
        className={className}
        onExpand={
          expandable
            ? () => {
                if (modalPresets?.[0]) setSelectedPresetId(modalPresets[0].id);
                setIsExpanded(true);
              }
            : undefined
        }
      >
        {children}
      </MapViewport>

      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalTitle}
          className="fixed inset-0 z-50 bg-charcoal/92 flex items-center justify-center p-2.5 sm:p-5"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="relative w-full max-w-5xl bg-paper-bright text-charcoal border-2 border-charcoal shadow-[8px_8px_0_#B82419] p-3 sm:p-4 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b-2 border-charcoal/20 pb-2">
              <span className="font-mono text-[0.75rem] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-charcoal truncate">
                {modalTitle}
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Close expanded map"
                className="h-8 w-8 inline-flex items-center justify-center border-2 border-charcoal bg-signal text-paper hover:bg-charcoal transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {modalPresets && modalPresets.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {modalPresets.map((preset) => {
                  const active = preset.id === selectedPresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`border-2 border-charcoal px-2.5 py-1 font-mono text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? 'bg-signal text-paper shadow-[2px_2px_0_#22211F]'
                          : 'bg-paper text-charcoal hover:bg-paper-dim'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}

            <MapViewport
              imageSrc={modalImageSrc ?? imageSrc}
              imageAlt={modalImageAlt ?? imageAlt}
              zoomImageSrc={zoomImageSrc}
              zoomImageAlt={zoomImageAlt}
              zoomSwitchThreshold={zoomSwitchThreshold}
              locked={false}
              minZoom={minZoom}
              maxZoom={maxZoom}
              initialZoom={activePreset?.zoom ?? modalInitialZoom}
              initialCenter={activePreset?.center ?? baseCenter}
              safeBounds={safeBounds}
              hideCornerTags={hideCornerTags}
              expandButtonPosition={expandButtonPosition}
              activePreset={activePreset}
              className="aspect-[16/9] max-h-[68vh]"
              isModal
            >
              {children}
            </MapViewport>

            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-charcoal/75 text-center">
              {modalHint}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

import { ChevronDown, Move, RotateCcw } from 'lucide-react';
import { type PointerEvent, useRef, useState } from 'react';
import { ASSETS, OUTCOMES_LIST } from '../../data/infopackData';

const TARGET_OFFSET = { x: 46.22, y: -7.51 };
const SNAP_THRESHOLD = 9.0;

export function OutcomesSection() {
  const [expandedId, setExpandedId] = useState<string>('');
  const [handOffset, setHandOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isMatched, setIsMatched] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);

  const clampAcrossSlide = (xPct: number, yPct: number) => {
    const stageRect = stageRef.current?.getBoundingClientRect();
    const secRect = sectionRef.current?.getBoundingClientRect();
    if (!stageRect || !secRect || stageRect.width === 0 || stageRect.height === 0) {
      return { x: xPct, y: yPct };
    }

    // Visual bounding of the hand sits roughly in x:[0..50%], y:[26%..56%] inside stageRef
    const minX = ((secRect.left - stageRect.left) / stageRect.width) * 100 + 2;
    const maxX = ((secRect.right - stageRect.left) / stageRect.width) * 100 - 48;
    const minY = ((secRect.top - stageRect.top) / stageRect.height) * 100 - 22;
    const maxY = ((secRect.bottom - stageRect.top) / stageRect.height) * 100 - 54;

    return {
      x: Math.min(Math.max(xPct, minX), Math.max(minX, maxX)),
      y: Math.min(Math.max(yPct, minY), Math.max(minY, maxY)),
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startOffsetX: handOffset.x,
      startOffsetY: handOffset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dxPct = ((e.clientX - dragStartRef.current.clientX) / rect.width) * 100;
    const dyPct = ((e.clientY - dragStartRef.current.clientY) / rect.height) * 100;

    const next = clampAcrossSlide(
      dragStartRef.current.startOffsetX + dxPct,
      dragStartRef.current.startOffsetY + dyPct,
    );

    const dist = Math.hypot(next.x - TARGET_OFFSET.x, next.y - TARGET_OFFSET.y);
    if (dist < SNAP_THRESHOLD) {
      setHandOffset(TARGET_OFFSET);
      setIsMatched(true);
    } else {
      setHandOffset(next);
      setIsMatched(false);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const resetPuzzle = () => {
    setIsMatched(false);
    setHandOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="outcomes"
      ref={sectionRef}
      className="relative bg-signal text-paper border-b border-charcoal/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/30 pb-2">
          <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-paper whitespace-nowrap">
            WHAT WE CREATE · OUTCOMES
          </span>
          <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-paper/85 whitespace-nowrap">
            MANIFESTO · TOOLBOX · ATLAS · NETWORK
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2 sm:gap-6 items-center pt-2 sm:pt-0">
          {/* Left Column: Outcomes Text & Accordions */}
          <div className="col-span-7 flex flex-col gap-2.5 sm:gap-3.5 justify-center relative z-40 min-w-0">
            <div>
              <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-paper/90 block mb-0.5 sm:mb-1">
                WHAT WE CREATE
              </span>
              <h2 className="font-display uppercase leading-[0.94] tracking-[0.01em] text-[2.5rem] sm:text-[clamp(2.75rem,4.9vw,4.1rem)] whitespace-nowrap relative z-40 text-paper">
                WHAT COMES <span className="bg-paper text-signal px-1.5 sm:px-2 inline-block shadow-[3px_3px_0_#22211F]">OUT OF IT</span>
              </h2>
              <p className="editorial-slogan text-[0.9375rem] sm:text-lg text-paper/90 mt-1 sm:mt-1.5">
                made by young people, free for everyone
              </p>
            </div>

            <div className="divide-y divide-paper/30 border-y border-paper/30">
              {OUTCOMES_LIST.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div key={item.id} className="py-1.5 sm:py-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? '' : item.id))
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-2 sm:gap-3 cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.45rem] sm:text-[1.45rem] tracking-wide text-paper uppercase leading-tight group-hover:underline">
                          {item.title}
                        </h3>
                        <p className="font-body text-[0.875rem] sm:text-xs font-medium text-paper/85 mt-0.5 leading-snug">
                          {item.subtitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 text-paper shrink-0 mt-0.5 sm:mt-1 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-1.5 sm:mt-2 bg-paper text-charcoal border border-charcoal/25 p-2 sm:p-3 flex flex-col gap-1 sm:gap-1.5">
                        <p className="font-body text-[1.125rem] sm:text-xs font-medium text-charcoal/90 leading-snug">
                          {item.description}
                        </p>
                        <ul className="flex flex-col gap-1 sm:gap-1.5 pt-1 sm:pt-1.5 border-t border-charcoal/15 list-disc pl-3.5 sm:pl-4">
                          {item.takeawayPoints.map((point) => (
                            <li
                              key={point}
                              className="font-body text-[1.125rem] sm:text-xs text-charcoal/80 leading-snug"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Free-Roam Across Entire Slide Interactive Puzzle Hand (compact & allowed to overlap on mobile) */}
          <div className="col-span-5 flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 relative z-30 -ml-4 sm:ml-0 pt-2 sm:pt-0">
            <div
              ref={stageRef}
              className="relative w-full max-w-[14.75rem] sm:max-w-[16.5rem] md:max-w-[21rem] aspect-[450/637] mx-auto select-none overflow-visible"
            >
              {/* Fixed Silhouette Body Layer */}
              <img
                src={ASSETS.outcomesPuzzleBody}
                alt="Illustrated puzzle figure with a missing eye piece socket"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-full object-contain block pointer-events-none select-none"
              />

              {/* Draggable Hand Holding Eye Puzzle Piece — Can Move Freely Across Entire Slide */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Drag the hand with the eye puzzle piece anywhere across the section or snap it into the missing eye"
                aria-valuenow={isMatched ? 100 : Math.round((handOffset.x / TARGET_OFFSET.x) * 100)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isMatched) {
                      resetPuzzle();
                    } else {
                      setHandOffset(TARGET_OFFSET);
                      setIsMatched(true);
                    }
                  }
                }}
                style={{
                  transform: `translate3d(${handOffset.x}%, ${handOffset.y}%, 0)`,
                }}
                className={`absolute inset-0 z-40 touch-none select-none ${
                  isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab transition-transform duration-200 ease-out'
                }`}
              >
                <img
                  src={ASSETS.outcomesPuzzleHand}
                  alt="Draggable hand holding the missing eye puzzle piece"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain block pointer-events-none"
                />

                {/* Black Mouse Pointer & Move Indicator (visible at start until dragged/matched) */}
                {!isDragging && !isMatched && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[18%] sm:left-[24%] top-[44%] sm:top-[47%] z-50 flex items-center gap-0.5 sm:gap-1 scale-75 sm:scale-100 origin-left animate-tap-hand"
                  >
                    <svg
                      viewBox="0 0 28 28"
                      className="w-5 h-5 sm:w-6 sm:h-6 -mt-2 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]"
                    >
                      <path
                        d="M4 3 L11 23 L14.5 16.5 L22 14 L4 3 Z"
                        fill="#22211F"
                        stroke="#ECE7DC"
                        strokeWidth="2.2"
                        strokeLinejoin="miter"
                      />
                      <path
                        d="M14.5 16.5 L20.5 22.5"
                        stroke="#22211F"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                    </svg>
                    <span className="inline-flex items-center gap-1 bg-charcoal text-paper border border-paper px-1 sm:px-1.5 py-0.5 font-mono text-[0.5rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.14em] shadow-md">
                      <Move className="h-2 w-2 sm:h-2.5 sm:w-2.5" aria-hidden="true" />
                      <span>DRAG</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2.5 text-center">
              <span className="font-mono text-[0.4375rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] leading-tight text-paper/90">
                {isMatched ? 'PIECE MATCHED · COMPLETE PICTURE' : 'CLICK & MOVE PIECE TO MATCH'}
              </span>
              {(isMatched || handOffset.x !== 0 || handOffset.y !== 0) && (
                <button
                  type="button"
                  onClick={resetPuzzle}
                  aria-label="Reset puzzle piece"
                  className="inline-flex items-center gap-1 border border-paper/50 bg-paper/15 px-1.5 sm:px-2 py-0.5 font-mono text-[0.5625rem] sm:text-[0.625rem] font-bold uppercase tracking-wider text-paper hover:bg-paper hover:text-signal transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

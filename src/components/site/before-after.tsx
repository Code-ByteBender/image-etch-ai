import { useRef, useState, useCallback, useEffect } from "react";

interface Props {
  before: string;
  after: string;
  className?: string;
}

export function BeforeAfter({ before, after, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      update(x);
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [update]);

  // spacer width (px) between the two panes
  const spacer = 12;

  return (
    <div
      ref={ref}
      className={`relative flex items-stretch overflow-hidden rounded-2xl border border-border bg-checker select-none ${className ?? ""}`}
    >
      <div className="overflow-hidden" style={{ flex: `0 0 ${pos}%` }}>
        <img src={before} alt="Original" className="block h-full w-full object-contain" draggable={false} />
      </div>

      <div style={{ width: spacer }} aria-hidden />

      <div className="overflow-hidden flex-1">
        <img src={after} alt="After background removal" className="block h-full w-full object-contain" draggable={false} />
      </div>

      {/* Divider line centered on the spacer */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-white shadow-elegant"
        style={{ left: `calc(${pos}% + ${spacer / 2}px - 1px)` }}
      />

      {/* Drag handle */}
      <button
        type="button"
        aria-label="Drag to compare"
        className="absolute top-1/2 z-20 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-border bg-background text-foreground shadow-elegant"
        style={{ left: `calc(${pos}% + ${spacer / 2}px)` }}
        onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
        onTouchStart={(e) => { dragging.current = true; update(e.touches[0].clientX); }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
        </svg>
      </button>

      <span className="absolute left-3 top-3 z-10 rounded-full bg-background/80 px-2 py-0.5 text-xs font-medium text-foreground backdrop-blur">Before</span>
      <span className="absolute right-3 top-3 z-10 rounded-full bg-background/80 px-2 py-0.5 text-xs font-medium text-foreground backdrop-blur">After</span>
    </div>
  );
}
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface ScrollAreaProps {
  children: ReactNode;
  className?: string;
  maxHeightClassName?: string;
  thumbColor?: string;
}

/**
 * Custom scrollable container with a React-rendered interactive scrollbar track & thumb.
 */
export function ScrollArea({
  children,
  className = "",
  maxHeightClassName = "max-h-44",
  thumbColor = "rgba(255, 255, 255, 0.28)",
}: ScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{ startY: number; startScrollTop: number } | null>(
    null
  );

  const [thumbHeight, setThumbHeight] = useState(0);
  const [thumbTop, setThumbTop] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateMetrics = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const overflow = scrollHeight > clientHeight + 1;
    setHasOverflow(overflow);
    if (!overflow) {
      setThumbHeight(0);
      setThumbTop(0);
      return;
    }
    const ratio = clientHeight / scrollHeight;
    const nextThumbH = Math.max(24, Math.round(clientHeight * ratio));
    const maxScrollTop = scrollHeight - clientHeight;
    const maxThumbTop = clientHeight - nextThumbH;
    const nextThumbTop =
      maxScrollTop > 0 ? (scrollTop / maxScrollTop) * maxThumbTop : 0;

    setThumbHeight(nextThumbH);
    setThumbTop(nextThumbTop);
  }, []);

  useEffect(() => {
    updateMetrics();
    const el = viewportRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateMetrics);
    observer.observe(el);
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }
    return () => observer.disconnect();
  }, [children, updateMetrics]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = viewportRef.current;
      const drag = dragStateRef.current;
      if (!el || !drag) return;

      const { scrollHeight, clientHeight } = el;
      const maxScrollTop = scrollHeight - clientHeight;
      const maxThumbTop = clientHeight - thumbHeight;
      if (maxThumbTop <= 0) return;

      const deltaY = e.clientY - drag.startY;
      const scrollDelta = (deltaY / maxThumbTop) * maxScrollTop;
      el.scrollTop = Math.min(
        maxScrollTop,
        Math.max(0, drag.startScrollTop + scrollDelta)
      );
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      dragStateRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, thumbHeight]);

  const handleThumbMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const el = viewportRef.current;
    if (!el) return;
    dragStateRef.current = {
      startY: e.clientY,
      startScrollTop: el.scrollTop,
    };
    setIsDragging(true);
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const clickRatio = (e.clientY - rect.top) / rect.height;
    el.scrollTo({
      top: clickRatio * (el.scrollHeight - el.clientHeight),
      behavior: "smooth",
    });
  };

  return (
    <div className={`relative flex ${className}`}>
      <div
        ref={viewportRef}
        onScroll={updateMetrics}
        className={`w-full overflow-y-auto pr-2.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${maxHeightClassName}`}
      >
        <div>{children}</div>
      </div>

      {hasOverflow && (
        <div
          ref={trackRef}
          onClick={handleTrackClick}
          className="absolute top-0 right-0 bottom-0 w-1.5 rounded-full bg-white/[0.06] cursor-pointer"
        >
          <div
            onMouseDown={handleThumbMouseDown}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-full transition-colors duration-150 hover:brightness-125"
            style={{
              height: `${thumbHeight}px`,
              transform: `translateY(${thumbTop}px)`,
              backgroundColor: thumbColor,
            }}
          />
        </div>
      )}
    </div>
  );
}

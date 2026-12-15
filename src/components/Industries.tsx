import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { solutions, type Solution } from "../data/site";
import Container from "./Container";
import Icon, { type SymbolName } from "./Icon";
import Visual from "./Visual";

const icons: Record<string, SymbolName> = {
  "smart-home": "home", "smart-school": "school", "smart-farm": "farm",
  "smart-workplace": "clock", "smart-city": "city", logistics: "truck", "trailer-telematics": "truck",
  "care-homes": "care", healthcare: "cross", industrial: "factory", commercial: "city", security: "shield",
};

export function IndustryCard({ solution }: { solution: Solution }) {
  return (
    <Link className="industry" data-scene={solution.slug} to={`/solutions/${solution.slug}`} aria-label={solution.shortTitle}>
      <Visual name={solution.slug} sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw" />
      <Icon name={icons[solution.slug]} size={27} className="relative" />
      <span className="relative flex w-full items-center justify-between gap-3">
        {solution.shortTitle}<Icon name="diagonal" />
      </span>
    </Link>
  );
}

export default function Industries() {
  const strip = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");
  const direction = useRef(1);
  const frame = useRef<number | null>(null);
  const resumeAfter = useRef(0);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media?.addEventListener("change", update);
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    const row = strip.current!;
    observer?.observe(row);
    const updateEdge = () => {
      setEdge(row.scrollLeft <= 1 ? "start" : row.scrollLeft >= row.scrollWidth - row.clientWidth - 1 ? "end" : null);
    };
    const resize = window.ResizeObserver && new ResizeObserver(updateEdge);
    resize?.observe(row);
    row.addEventListener("scroll", updateEdge);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      resize?.disconnect();
      row.removeEventListener("scroll", updateEdge);
      observer?.disconnect();
      media?.removeEventListener("change", update);
    };
  }, []);

  const move = useCallback((step: number) => {
    const row = strip.current;
    if (!row || frame.current !== null) return;
    const pitch = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    const from = row.scrollLeft;
    const end = row.scrollWidth - row.clientWidth;
    const target = Math.max(0, Math.min(end, (Math.round(from / pitch) + step) * pitch));
    if (reduced || Math.abs(target - from) < 1) {
      row.scrollLeft = target;
      return;
    }

    // Let native snapping handle touch scrolling between timed slides.
    row.dataset.moving = "";
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1150));
      row.scrollLeft = from + (target - from) * (1 - Math.cos(Math.PI * t)) / 2;
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        delete row.dataset.moving;
        frame.current = null;
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, [reduced]);

  useEffect(() => {
    if (!visible || paused || reduced || hovered || focused) return;
    const timer = window.setInterval(() => {
      const row = strip.current;
      if (!row || document.hidden || document.querySelector("dialog[open]") || performance.now() < resumeAfter.current) return;
      if (row.scrollLeft >= row.scrollWidth - row.clientWidth - 1) direction.current = -1;
      if (row.scrollLeft <= 1) direction.current = 1;
      move(direction.current);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [visible, paused, reduced, hovered, focused, move]);

  function hold() {
    resumeAfter.current = performance.now() + 6000;
    if (frame.current !== null && strip.current) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
      delete strip.current.dataset.moving;
    }
  }

  function stepBy(amount: number) {
    if (frame.current !== null) return;
    hold();
    direction.current = amount;
    move(amount);
  }

  return (
    <section className="bg-white" aria-label="Industries">
      <Container className="py-12 lg:py-14">
        <div className="industry-heading mb-7 flex items-center justify-between gap-3">
          <h2 className="section-title">Solutions by industry</h2>
          <div className="flex shrink-0 items-center gap-2">
            <Link className="mr-5 hidden items-center gap-2 text-sm font-semibold text-brand-600 hover:underline sm:flex" to="/solutions">
              View all solutions <Icon name="arrow" size={17} />
            </Link>
            <button className="circle" aria-label="Previous industry" disabled={edge === "start"} onClick={() => stepBy(-1)}><Icon name="arrow" className="rotate-180" /></button>
            {!reduced && (
              <button className="circle" aria-label={paused ? "Play industry carousel" : "Pause industry carousel"}
                onClick={() => setPaused(current => !current)}>
                <Icon name={paused ? "play" : "pause"} size={18} />
              </button>
            )}
            <button className="circle" aria-label="Next industry" disabled={edge === "end"} onClick={() => stepBy(1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="industry-strip" ref={strip}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onTouchStart={hold} onTouchMove={hold} onTouchEnd={hold} onWheel={hold}
          onFocus={() => { hold(); setFocused(true); }}
          onBlur={() => setFocused(false)}>
          {solutions.map(solution => <IndustryCard key={solution.slug} solution={solution} />)}
        </div>
        <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 sm:hidden" to="/solutions">
          View all solutions <Icon name="arrow" size={17} />
        </Link>
      </Container>
    </section>
  );
}

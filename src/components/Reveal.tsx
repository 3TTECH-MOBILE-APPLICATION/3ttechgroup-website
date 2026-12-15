import { useEffect, useRef, type PropsWithChildren } from "react";

type RevealProps = PropsWithChildren<{
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
  stagger?: boolean;
  "aria-live"?: "polite";
}>;

export default function Reveal({ as: Tag = "div", stagger = Tag !== "div", ...props }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add(stagger ? "list-enter" : "enter");
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [Tag, stagger]);
  return <Tag {...props} ref={(element: HTMLElement | null) => { ref.current = element; }} />;
}

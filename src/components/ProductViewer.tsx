import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gatewayModel } from "../data/media";
import Hotspot from "./Hotspot";
import Icon from "./Icon";
import Visual from "./Visual";
import type { createScene } from "./scene";

const features = [
  {
    title: "Ethernet ports", point: [.78, -.1, 1.7],
    text: "Wired devices could connect over a local network. A camera may need a separate PoE switch or injector. Port count and power delivery are unconfirmed.",
  },
  {
    title: "Status lights", point: [-1.67, -.1, 1.7],
    text: "Local indicators could show power and link activity. Their colours and meanings are still under review.",
  },
  {
    title: "Local processing", point: [0, .46, -.65],
    text: "The gateway would keep a local device registry and check permissions before accepting commands. Cloud management would be optional.",
  },
] as const;

type Controls = Awaited<ReturnType<typeof createScene>>;

export default function ProductViewer({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const [controls, setControls] = useState<Controls>();
  const [fallback, setFallback] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const modal = dialog.current!;
    const surface = canvas.current!;
    const lifecycle = new AbortController();
    const { signal } = lifecycle;
    modal.showModal();
    function showFallback() {
      setFallback(true);
      setControls(undefined);
      lifecycle.abort();
    }
    async function start() {
      const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
      if (device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 || !window.WebGL2RenderingContext) {
        return showFallback();
      }
      const context = surface.getContext("webgl2", { failIfMajorPerformanceCaveat: true, alpha: true, antialias: true });
      if (!context) return showFallback();
      surface.addEventListener("webglcontextlost", showFallback, { signal });
      const { createScene } = await import("./scene");
      if (signal.aborted) return;
      const pins = features.map(({ point }, i) => ({ point, element: markers.current[i]! }));
      const scene = await createScene(surface, context, gatewayModel, pins, signal);
      if (!signal.aborted) setControls(scene);
    }
    start().catch(() => { if (!signal.aborted) showFallback(); });
    return () => {
      lifecycle.abort();
      modal.close();
    };
  }, []);

  return createPortal(
    <dialog className="viewer" ref={dialog} aria-labelledby="viewer-title" onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") controls?.turn(-1);
        if (event.key === "ArrowRight") controls?.turn(1);
      }}>
      <div className="relative">
        <button className="circle absolute right-4 top-4 z-10" aria-label="Close viewer" onClick={onDismiss}>
          <Icon name="close" />
        </button>
        <div className="viewer-grid">
          <div className="flex flex-col justify-center bg-[#eeeff7] pb-5 pt-10">
            <div className="stage">
              {!controls && <Visual name="universal-gateway" priority className="absolute inset-0 h-full w-full object-contain" />}
              <canvas className={controls ? "" : "invisible"} ref={canvas} aria-label="Rotatable gateway concept" />
              <div hidden={!controls}>
                {features.map((feature, i) => (
                  <Hotspot key={feature.title} label={feature.title} active={i === index} onSelect={() => setIndex(i)}
                    ref={element => { markers.current[i] = element; }} />
                ))}
              </div>
            </div>
            {controls ? (
              <div className="flex items-center justify-center gap-3">
                <button className="circle" aria-label="Rotate left" onClick={() => controls.turn(-1)}><Icon name="arrow" className="rotate-180" /></button>
                <button className="circle" aria-label="Reset view" onClick={() => controls.turn(0)}><Icon name="reset" /></button>
                <button className="circle" aria-label="Rotate right" onClick={() => controls.turn(1)}><Icon name="arrow" /></button>
              </div>
            ) : (
              <p role="status" className="px-5 text-center text-sm text-muted">
                {fallback ? "Static concept view · 3D unavailable on this device" : "Opening 3D view…"}
              </p>
            )}
          </div>
          <div className="p-6 sm:p-10">
            <h2 id="viewer-title" className="mb-5 pr-8 text-3xl font-semibold">Gateway connections</h2>
            <p className="mb-5 text-sm text-muted">Concept model · Unqualified hardware · Not for sale</p>
            <div className="list-enter divide-y divide-line border-y border-line">
              {features.map((feature, i) => (
                <button key={feature.title} className="flex w-full items-center justify-between py-3 text-left font-semibold aria-pressed:text-brand-600"
                  aria-pressed={i === index} onClick={() => { setIndex(i); controls?.turn(0); }}>
                  {feature.title}<Icon name="arrow" size={17} />
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-5 text-sm leading-6 text-muted">{features[index].text}</p>
            {controls && <p className="mt-4 text-xs text-muted">Drag the model or use the left and right arrow keys.</p>}
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}

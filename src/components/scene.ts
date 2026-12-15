import {
  DirectionalLight, HemisphereLight, Mesh, OrthographicCamera,
  Scene, Spherical, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export type Pin = { point: readonly number[]; element: HTMLElement };

export async function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext,
  url: string, pins: Pin[], signal: AbortSignal) {
  const { scene: model } = await new GLTFLoader().loadAsync(url);
  function releaseModel() {
    model.traverse(node => {
      if (!(node instanceof Mesh)) return;
      node.geometry.dispose();
      for (const material of [node.material].flat()) material.dispose();
    });
  }
  if (signal.aborted) {
    releaseModel();
    return;
  }

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new Scene();
  const key = new DirectionalLight(0xffffff, 2.3);
  key.position.set(-4, 6, 5);
  const edge = new DirectionalLight(0xd4c6ff, 3.3);
  edge.position.set(4, 3, -4);
  scene.add(model, key, edge, new HemisphereLight(0xffffff, 0xb3adc8, 1.5));

  const camera = new OrthographicCamera(-4, 4, 3, -3, .1, 50);
  camera.position.set(5, 4, 9);
  const orbit = new OrbitControls(camera, canvas);
  orbit.enablePan = orbit.enableZoom = false;
  orbit.minPolarAngle = 0.22;
  orbit.maxPolarAngle = Math.PI / 2;
  orbit.saveState();

  function draw() {
    renderer.render(scene, camera);
    for (const { point, element } of pins) {
      const projected = new Vector3(...point).project(camera);
      element.style.left = (50 + projected.x * 50) + "%";
      element.style.top = (50 - projected.y * 50) + "%";
      element.hidden = point[2] > 1 && camera.position.z < 3.8;
    }
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const ratio = width / height;
    camera.top = Math.max(2.8, 3.55 / ratio);
    camera.right = camera.top * ratio;
    camera.left = -camera.right;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }
  const observer = new ResizeObserver(resize);
  signal.addEventListener("abort", () => {
    observer.disconnect();
    orbit.removeEventListener("change", draw);
    orbit.dispose();
    renderer.dispose();
    releaseModel();
  }, { once: true });
  orbit.addEventListener("change", draw);
  observer.observe(canvas);
  resize();
  return {
    turn(direction: number) {
      if (!direction) return orbit.reset();
      const spherical = new Spherical().setFromVector3(camera.position);
      spherical.theta += direction * Math.PI / 8;
      camera.position.setFromSpherical(spherical);
      orbit.update();
    },
  };
}

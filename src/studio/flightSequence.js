export { loadAircraft } from "./Cinema";
import * as T from "three";
import { aircraft, landscape } from "./Cinema";
import { silkLayer } from "./Silk";
const { sin, cos, exp } = Math;
// A latitude-longitude softbox environment puts long specular streaks on metal.
export function studio() {
  const w = 256,
    h = 128,
    pixels = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = i / w,
        y = j / h,
        k = (j * w + i) * 4;
      const band = (d, width) => exp(-((d / width) ** 2));
      const soft =
        18 +
        90 * y +
        125 * band(y - 0.64 - 0.07 * sin(12 * x), 0.045) +
        100 * band(x - 0.28, 0.038);
      const warm = 142 * band(y - 0.43, 0.021) + 95 * band(x - 0.7, 0.055);
      pixels[k] = Math.min(255, soft + warm);
      pixels[k + 1] = Math.min(255, soft + 0.47 * warm);
      pixels[k + 2] = Math.min(255, soft * 1.07 + 0.12 * warm);
      pixels[k + 3] = 255;
    }
  const map = new T.DataTexture(pixels, w, h);
  map.mapping = T.EquirectangularReflectionMapping;
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}
export function startSequence(canvas, prefs, template, ready, fallback) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.autoClear = false;
  const parent = canvas.parentElement.parentElement;
  const threads = new T.Scene(),
    flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  const layers = [silkLayer(true), silkLayer(false)];
  layers.forEach(({ mesh }) => threads.add(mesh));
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(19, 2, 0.05, 50);
  const env = studio();
  scene.environment = env;
  const mount = new T.Group(),
    jet = new T.Group();
  scene.add(mount);
  mount.add(jet);
  aircraft(jet, template);
  const land = landscape(scene);
  land.rotation.x = 0.38;
  const sun = new T.DirectionalLight(0xfff6e9, 2.1),
    rim = new T.DirectionalLight(0xff9934, 4.3),
    sky = new T.DirectionalLight(0xc6e4ff, 1.2);
  sun.position.set(-3, 5, 4);
  rim.position.set(1, 0.65, -4);
  sky.position.set(5, 1, 1);
  scene.add(sun, rim, sky, new T.HemisphereLight(0xffeed7, 0x615349, 0.7));
  const light = () =>
    document.documentElement.dataset.brandTheme === "light" ? 1 : 0;
  let mode = light(),
    targetMode = mode,
    visible = true,
    lost = false,
    raf = 0,
    last = 0,
    clock = 0,
    target = 0,
    progress = 0,
    leaving = 0,
    bank = 0,
    w = 1,
    h = 1,
    small = false,
    first = true,
    alive = true;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const measure = () => {
    const rect = parent.getBoundingClientRect();
    target = clamp(
      1 - rect.top / Math.min(innerHeight, rect.width * (small ? 1.23 : 0.57)),
    );
    leaving = clamp(-rect.top / Math.max(rect.height * 0.85, 1));
    if (prefs.current.tab && target < 1 && !prefs.current.paused) sync();
  };
  function render(now) {
    raf = 0;
    if (!visible || lost || !alive) return;
    const { paused, tab } = prefs.current;
    const dt = Math.min(0.045, Math.max(0, (now - last) / 1000));
    last = now;
    if (!paused) clock += dt;
    progress = paused
      ? progress
      : progress + (target - progress) * (1 - exp(-dt * 12));
    mode = paused
      ? targetMode
      : mode + (targetMode - mode) * (1 - exp(-dt * 8));
    const ease = progress * progress * (3 - 2 * progress);
    const blend = tab ? 0 : ease;
    for (const { mesh, uniforms } of layers) {
      uniforms.phase.value = clock * 0.72;
      uniforms.mobile.value = small ? 1 : 0;
      uniforms.progress.value = blend;
      uniforms.reveal.value = tab ? 0 : 1;
      uniforms.lightMode.value = mode;
      const kind = mode < 0.45 ? T.AdditiveBlending : T.NormalBlending;
      if (mesh.material.blending !== kind) mesh.material.blending = kind;
    }
    renderer.clear();
    renderer.render(threads, flat);
    if (!tab) {
      renderer.clearDepth();
      const height = small ? w * 0.57 : h * 0.494;
      const base = small ? w * 0.085 : 0;
      renderer.setViewport(0, base, w, height);
      renderer.setScissor(0, base, w, height);
      renderer.setScissorTest(true);
      cam.aspect = w / height;
      cam.position.set(0, 0, small ? 8.45 : 7.67);
      cam.updateProjectionMatrix();
      if (!paused) bank += (leaving - bank) * (1 - exp(-dt * 10));
      const exit = bank * bank * (3 - 2 * bank);
      const scale = 0.89 * (1 - 0.42 * exit);
      mount.scale.setScalar(scale * (0.99 + 0.045 * ease));
      mount.position.set(
        (small ? 0.01 : 0.205) + 0.03 * (1 - ease) + 0.46 * exit,
        -0.02 + 0.03 * sin(clock * 0.58) - 0.025 * ease,
        0,
      );
      mount.rotation.set(
        0.116 + 0.014 * (1 - ease) + 0.018 * sin(clock * 0.39),
        -0.82 + 0.65 * exit + 0.096 * ease + 0.032 * sin(clock * 0.3),
        0.112 - 0.62 * exit + 0.03 * (1 - ease) + 0.03 * cos(clock * 0.45),
        "ZXY",
      );

      land.position.y = -1.54;
      land.position.z = 0.38 * sin(clock * 0.26);
      if (land.children[0] instanceof T.LineSegments)
        land.children[0].material.opacity = 0.63 - mode * 0.48;
      sun.intensity = 1.8 + mode * 0.46;
      rim.intensity = 2.35 - mode * 0.9;
      scene.environmentIntensity = 0.79 + mode * 0.26;
      renderer.render(scene, cam);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, w, h);
    }
    if (first) {
      first = false;
      ready();
    }
    if (!paused && (!tab || target < 1 || Math.abs(mode - targetMode) > 0.001))
      raf = requestAnimationFrame(render);
  }
  function sync() {
    if (!raf && visible && alive) raf = requestAnimationFrame(render);
  }
  function fit() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    small = matchMedia("(max-width:760px)").matches;
    if (!w || !h) return;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 2, 2200 / Math.max(w, h)),
    );
    renderer.setSize(w, h, false);
    measure();
    sync();
  }
  const resize = new ResizeObserver(fit);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const observer = new MutationObserver(() => {
    targetMode = light();
    sync();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-brand-theme"],
  });
  const onLoss = (e) => {
    e.preventDefault();
    lost = true;
    fallback();
  };
  const restore = () => {
    lost = false;
    first = true;
    fit();
  };
  canvas.addEventListener("webglcontextlost", onLoss);
  canvas.addEventListener("webglcontextrestored", restore);
  window.addEventListener("scroll", measure, { passive: true });
  resize.observe(canvas);
  view.observe(parent);
  fit();
  progress = target;
  return {
    sync,
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      view.disconnect();
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      canvas.removeEventListener("webglcontextlost", onLoss);
      canvas.removeEventListener("webglcontextrestored", restore);
      for (const s of [scene, threads])
        s.traverse((o) => {
          if (o instanceof T.Mesh || o instanceof T.Line) {
            o.geometry.dispose();
            o.material.map?.dispose();
            o.material.dispose();
            if (o instanceof T.InstancedMesh) o.dispose();
          }
        });
      env.dispose();
      renderer.dispose();
    },
  };
}

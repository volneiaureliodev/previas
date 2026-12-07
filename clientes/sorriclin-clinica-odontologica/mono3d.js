/* Monograma ou logo em vidro 3D (Three.js).
   Com logo em SVG: o desenho da logo vira peça de vidro 3D nas cores dela.
   Com logo em PNG/JPG: a logo aparece sobre uma placa de vidro 3D.
   Sem logo: as iniciais do CONFIG viram letras de vidro.
   Se o aparelho não tiver WebGL, se a pessoa preferir menos movimento ou se algo falhar,
   o monograma plano (SVG) continua no lugar. Nada para editar aqui. */
import * as THREE from "three";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const FONTES = {
  sans: "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/helvetiker_bold.typeface.json",
  serif: "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/gentilis_bold.typeface.json",
  classica: "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/optimer_bold.typeface.json",
};

export async function monograma3D(box, C) {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cores = C.cores;
  const letras = (C.iniciais || C.nome[0]).slice(0, 2).toUpperCase();

  const canvas = document.createElement("canvas");
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" }); }
  catch { return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMappingExposure = 1.35;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // Fundo: o mesmo degradê do arco, para o vidro refratar as cores da marca
  const g = document.createElement("canvas"); g.width = 256; g.height = 256;
  const gx = g.getContext("2d"), grad = gx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, cores.medio); grad.addColorStop(1, cores.profundo);
  gx.fillStyle = grad; gx.fillRect(0, 0, 256, 256);
  const glow = gx.createRadialGradient(150, 96, 4, 150, 96, 120);
  glow.addColorStop(0, cores.claro); glow.addColorStop(1, "rgba(0,0,0,0)");
  gx.globalAlpha = 0.55; gx.fillStyle = glow; gx.fillRect(0, 0, 256, 256); gx.globalAlpha = 1;
  const bgTex = new THREE.CanvasTexture(g); bgTex.colorSpace = THREE.SRGBColorSpace;
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: bgTex }));
  bg.position.z = -6; scene.add(bg);

  // Linhas finas atrás das letras, que o vidro distorce (dão a sensação de espessura)
  const grid = new THREE.GridHelper(40, 40, new THREE.Color(cores.claro), new THREE.Color(cores.claro));
  grid.rotation.x = Math.PI / 2; grid.position.z = -5.9;
  grid.material.transparent = true; grid.material.opacity = 0.16; scene.add(grid);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 13);

  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(4, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(cores.claro), 2.2); rim.position.set(-6, -2, 3); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  const vidro = (cor, dist = 7) => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cor), metalness: 0, roughness: 0.08,
    transmission: 1, thickness: 1.4, ior: 1.45,
    attenuationColor: new THREE.Color(cor), attenuationDistance: dist,
    clearcoat: 1, clearcoatRoughness: 0.04, iridescence: 0.3, specularIntensity: 1, envMapIntensity: 1.8,
  });

  const grupo = new THREE.Group(); scene.add(grupo);
  const peca = (ch, cor, dist) => {
    const geo = new TextGeometry(ch, { font, size: 3.4, depth: 1.1, curveSegments: 10,
      bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.12, bevelSegments: 6 });
    geo.computeBoundingBox(); geo.center();
    return new THREE.Mesh(geo, vidro(cor, dist));
  };

  let font, temLogo = false;
  const arquivoLogo = C.logo3d || C.logo;
  if (arquivoLogo) {
    try { temLogo = await (/\.svg(\?|$)/i.test(arquivoLogo) ? logoSVG : logoImagem)(grupo, arquivoLogo, vidro); }
    catch { temLogo = false; }
  }
  if (!temLogo) {
    try { font = await new FontLoader().loadAsync(FONTES[C.fonte3d] || FONTES.sans); }
    catch { renderer.dispose(); return false; }
    for (const ch of letras) if (!font.data.glyphs[ch]) { renderer.dispose(); return false; }
    const a = peca(letras[0], "#ffffff");
    grupo.add(a);
    if (letras.length === 2) {
      const b = peca(letras[1], C.cor3d || cores.claro, 2.6);
      const w = a.geometry.boundingBox.max.x - a.geometry.boundingBox.min.x;
      a.position.x = -w * 0.36; b.position.x = w * 0.36; b.position.z = -0.5;
      grupo.add(b);
    }
  }
  const medida = new THREE.Box3().setFromObject(grupo).getSize(new THREE.Vector3());

  const ajustar = () => {
    const r = box.getBoundingClientRect(); if (!r.width) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    // enquadra as letras com folga nas laterais
    const visivel = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    const alturaVisivel = visivel / camera.aspect;
    grupo.scale.setScalar(Math.min(1, (visivel * 0.6) / medida.x, (alturaVisivel * 0.5) / medida.y));
    grupo.position.y = 0.6;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(box); ajustar();

  // Movimento: flutua devagar e segue levemente o dedo/mouse
  let alvoX = 0, alvoY = 0, visivelNaTela = true, t0 = performance.now();
  box.addEventListener("pointermove", e => {
    const r = box.getBoundingClientRect();
    alvoY = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
    alvoX = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
  });
  box.addEventListener("pointerleave", () => { alvoX = 0; alvoY = 0; });
  new IntersectionObserver(([e]) => { visivelNaTela = e.isIntersecting; if (visivelNaTela && !reduz) loop(); }).observe(box);

  const quadro = (t) => {
    const s = (t - t0) / 1000;
    grupo.rotation.y += ((reduz ? -0.25 : Math.sin(s * 0.5) * 0.28 - 0.18) + alvoY - grupo.rotation.y) * 0.05;
    grupo.rotation.x += ((reduz ? 0.08 : Math.sin(s * 0.4) * 0.06 + 0.06) + alvoX - grupo.rotation.x) * 0.05;
    grupo.position.y = 0.6 + (reduz ? 0 : Math.sin(s * 0.8) * 0.12);
    renderer.render(scene, camera);
  };
  let rodando = false;
  function loop() {
    if (rodando) return; rodando = true;
    const passo = (t) => { if (!visivelNaTela) { rodando = false; return; } quadro(t); requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  }

  if (reduz) { grupo.rotation.set(0.08, -0.25, 0); for (let i = 0; i < 60; i++) quadro(t0); }
  else loop();

  canvas.className = "mono3d";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", temLogo ? `Logo de ${C.nome}` : C.nome);
  box.append(canvas);
  requestAnimationFrame(() => box.classList.add("has3d"));
  return true;
}

/* Logo vetorial: cada parte preenchida da logo vira uma peça de vidro na cor dela */
async function logoSVG(grupo, url, vidro) {
  const data = await new SVGLoader().loadAsync(url);
  const partes = [];
  for (const path of data.paths) {
    const fill = path.userData?.style?.fill;
    if (!fill || fill === "none" || path.userData.style.fillOpacity === 0) continue;
    for (const shape of SVGLoader.createShapes(path)) partes.push({ shape, cor: path.color });
  }
  if (!partes.length) return false;

  // tamanho da logo, para a espessura e o encaixe ficarem iguais em qualquer arquivo
  const caixa = new THREE.Box2();
  for (const { shape } of partes) for (const p of shape.getPoints(24)) caixa.expandByPoint(p);
  const tam = Math.max(caixa.max.x - caixa.min.x, caixa.max.y - caixa.min.y) || 1;

  const peca = new THREE.Group();
  partes.forEach(({ shape, cor }, i) => {
    const geo = new THREE.ExtrudeGeometry(shape, { depth: tam * 0.12, curveSegments: 16,
      bevelEnabled: true, bevelThickness: tam * 0.02, bevelSize: tam * 0.012, bevelSegments: 5 });
    const hex = "#" + cor.getHexString();
    // vidro colorido: mantém a cor da logo viva em vez de escurecer como vidro grosso
    const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({
      color: cor, metalness: 0, roughness: 0.14, transmission: 0.42, thickness: 1, ior: 1.45,
      attenuationColor: cor, attenuationDistance: 20, emissive: cor, emissiveIntensity: 0.22,
      clearcoat: 1, clearcoatRoughness: 0.04, iridescence: 0.2, specularIntensity: 1, envMapIntensity: 1.6,
    }));
    m.position.z = i * tam * 0.004; // evita que camadas sobrepostas pisquem
    peca.add(m);
  });
  peca.scale.set(6.4 / tam, -6.4 / tam, 6.4 / tam); // SVG tem o eixo Y invertido
  const centro = new THREE.Box3().setFromObject(peca).getCenter(new THREE.Vector3());
  peca.position.sub(centro);
  grupo.add(peca);
  return true;
}

/* Logo em imagem: aparece sobre uma placa de vidro com bordas arredondadas */
async function logoImagem(grupo, url, vidro) {
  const tex = await new THREE.TextureLoader().loadAsync(url);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const ar = tex.image.width / tex.image.height;
  const w = ar >= 1 ? 5.6 : 5.6 * ar, h = w / ar;
  const placa = new THREE.Mesh(new RoundedBoxGeometry(w + 1.4, h + 1.4, 0.6, 6, 0.45), vidro("#ffffff", 9));
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.9, h + 0.9),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82 }));
  fundo.position.z = 0.31;
  const img = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  img.position.z = 0.33;
  grupo.add(placa, fundo, img);
  return true;
}

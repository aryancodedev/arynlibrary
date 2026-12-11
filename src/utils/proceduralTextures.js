import * as THREE from 'three';

let cachedWoodColor = null;
let cachedWoodRoughness = null;
let cachedParquetColor = null;
let cachedParquetRoughness = null;
let cachedMarbleColor = null;

function createCanvas(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return { canvas, ctx: canvas.getContext('2d') };
}

export function getWalnutWoodTextures() {
  if (cachedWoodColor && cachedWoodRoughness) {
    return { map: cachedWoodColor, roughnessMap: cachedWoodRoughness };
  }

  const { canvas: cCol, ctx: ctxCol } = createCanvas(512);
  const { canvas: cRough, ctx: ctxRough } = createCanvas(512);

  ctxCol.fillStyle = '#3e291e';
  ctxCol.fillRect(0, 0, 512, 512);
  ctxRough.fillStyle = '#a8a8a8';
  ctxRough.fillRect(0, 0, 512, 512);

  // Seamless directional wood fibers (no harsh noise)
  for (let i = 0; i < 120; i++) {
    const y = (i / 120) * 512;
    const h = 2 + (i % 5);
    const wave = Math.sin(i * 0.4) * 0.5 + 0.5;
    const alpha = 0.04 + wave * 0.07;

    ctxCol.fillStyle = i % 2 === 0 ? `rgba(26, 15, 10, ${alpha})` : `rgba(112, 75, 48, ${alpha})`;
    ctxCol.fillRect(0, y, 512, h);

    const rTone = Math.round(135 + wave * 45);
    ctxRough.fillStyle = `rgb(${rTone}, ${rTone}, ${rTone})`;
    ctxRough.fillRect(0, y, 512, h);
  }

  const map = new THREE.CanvasTexture(cCol);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  cachedWoodColor = map;
  cachedWoodRoughness = roughnessMap;
  return { map, roughnessMap };
}

export function getWalnutWoodTexture() {
  return getWalnutWoodTextures().map;
}

export function getParquetFloorTextures() {
  if (cachedParquetColor && cachedParquetRoughness) {
    return { map: cachedParquetColor, roughnessMap: cachedParquetRoughness };
  }

  const { canvas: cCol, ctx: ctxCol } = createCanvas(512);
  const { canvas: cRough, ctx: ctxRough } = createCanvas(512);

  ctxCol.fillStyle = '#241710';
  ctxCol.fillRect(0, 0, 512, 512);
  ctxRough.fillStyle = '#888888';
  ctxRough.fillRect(0, 0, 512, 512);

  const plankW = 64;
  const plankH = 128;
  const tones = ['#38251a', '#422c1f', '#312016', '#4a3223'];

  for (let col = 0; col < 8; col++) {
    const x = col * plankW;
    const offset = col % 2 === 0 ? 0 : plankH / 2;
    for (let row = -1; row < 5; row++) {
      const y = row * plankH + offset;
      const tone = tones[(col * 3 + row + 4) % tones.length];

      ctxCol.fillStyle = tone;
      ctxCol.fillRect(x + 1.5, y + 1.5, plankW - 3, plankH - 3);

      const roughVal = 110 + ((col + row + 4) % 4) * 14;
      ctxRough.fillStyle = `rgb(${roughVal}, ${roughVal}, ${roughVal})`;
      ctxRough.fillRect(x + 1.5, y + 1.5, plankW - 3, plankH - 3);

      // Subtle vertical grain lines along each plank
      ctxCol.fillStyle = 'rgba(20, 12, 8, 0.14)';
      for (let g = 1; g <= 4; g++) {
        ctxCol.fillRect(x + g * 12, y + 3, 1, plankH - 6);
      }
    }
  }

  const map = new THREE.CanvasTexture(cCol);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(9, 11);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(9, 11);

  cachedParquetColor = map;
  cachedParquetRoughness = roughnessMap;
  return { map, roughnessMap };
}

export function getParquetFloorTexture() {
  return getParquetFloorTextures().map;
}

export function getMarbleTexture() {
  if (cachedMarbleColor) return cachedMarbleColor;
  const { canvas, ctx } = createCanvas(256);
  ctx.fillStyle = '#dfd3be';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(130, 112, 92, 0.22)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i * 29) % 256);
    ctx.bezierCurveTo(85, ((i * 53) % 256), 170, ((i * 37) % 256), 256, ((i * 71) % 256));
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedMarbleColor = tex;
  return tex;
}

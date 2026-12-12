import * as THREE from 'three';

export const WAYPOINTS = {
  entrance: {
    position: [0, 1.7, 17.5],
    target: [0, 1.7, 12.0],
    duration: 1.5,
  },
  tour: {
    position: [0, 2.4, 6.0],
    target: [0, 1.6, -4.0],
    duration: 3.5,
  },
  reception: {
    position: [0, 1.56, -0.8],
    target: [0, 1.38, -4.65],
    duration: 1.8,
  },
  about: {
    position: [-7.0, 1.65, -2.0],
    target: [-10.4, 1.65, -2.0],
    duration: 1.9,
    aisleEntry: {
      position: [-2.8, 1.65, -2.0],
      target: [-10.4, 1.65, -2.0],
      duration: 1.2,
    },
  },
  projects: {
    position: [7.0, 1.65, -2.0],
    target: [10.4, 1.65, -2.0],
    duration: 1.9,
    aisleEntry: {
      position: [2.8, 1.65, -2.0],
      target: [10.4, 1.65, -2.0],
      duration: 1.2,
    },
  },
  skills: {
    position: [0, 1.65, -10.2],
    target: [0, 1.65, -13.6],
    duration: 1.8,
    preRoute: {
      position: [-3.2, 1.65, -3.5],
      target: [-1.0, 1.65, -8.5],
      duration: 1.1,
    },
    aisleEntry: {
      position: [0, 1.65, -6.2],
      target: [0, 1.65, -13.6],
      duration: 1.0,
    },
  },
  contact: {
    position: [10.2, 1.45, 10.0],
    target: [8.0, 1.15, 8.0],
    duration: 1.7,
    aisleEntry: {
      position: [2.2, 1.55, 8.0],
      target: [8.0, 1.2, 8.0],
      duration: 1.2,
    },
  },
  music: {
    position: [-5.5, 1.45, 10.0],
    target: [-8.0, 1.1, 8.0],
    duration: 1.7,
    aisleEntry: {
      position: [-2.2, 1.55, 8.0],
      target: [-8.0, 1.2, 8.0],
      duration: 1.2,
    },
  },
};

export const SAFE_HUB_WAYPOINT = {
  position: [0, 1.65, 2.5],
  target: [0, 1.5, -3.5],
};

export function getMobileAdjustedPosition(pos, target, isMobile, aspect = 1) {
  if (!isMobile) return pos;
  const p = new THREE.Vector3(...pos);
  const t = new THREE.Vector3(...target);
  const dir = p.clone().sub(t);
  // Portrait phones have a narrower horizontal view, so their camera needs
  // a larger distance based on the real canvas aspect ratio.
  const distanceFactor = aspect < 0.68 ? 1.34 : aspect < 0.85 ? 1.24 : 1.18;
  dir.multiplyScalar(distanceFactor);
  return t.clone().add(dir).toArray();
}

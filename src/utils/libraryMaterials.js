import * as THREE from 'three';
import { getMarbleTexture, getWalnutWoodTextures } from './proceduralTextures';

let cachedMaterials = null;

export function getLibraryMaterials() {
  if (cachedMaterials) return cachedMaterials;

  const { map: woodMap, roughnessMap: woodRough } = getWalnutWoodTextures();
  const marbleMap = getMarbleTexture();

  cachedMaterials = {
    walnutDark: new THREE.MeshStandardMaterial({
      map: woodMap,
      roughnessMap: woodRough,
      color: '#342218',
      roughness: 0.62,
      metalness: 0.04,
    }),
    walnutMid: new THREE.MeshStandardMaterial({
      map: woodMap,
      roughnessMap: woodRough,
      color: '#4c3224',
      roughness: 0.56,
      metalness: 0.04,
    }),
    mahogany: new THREE.MeshStandardMaterial({
      map: woodMap,
      roughnessMap: woodRough,
      color: '#5a2d1f',
      roughness: 0.46,
      metalness: 0.05,
    }),
    agedOak: new THREE.MeshStandardMaterial({
      map: woodMap,
      roughnessMap: woodRough,
      color: '#76543a',
      roughness: 0.68,
      metalness: 0.02,
    }),
    antiqueBrass: new THREE.MeshStandardMaterial({
      color: '#B89558',
      metalness: 0.86,
      roughness: 0.26,
    }),
    darkBronze: new THREE.MeshStandardMaterial({
      color: '#4b3b2b',
      metalness: 0.78,
      roughness: 0.36,
    }),
    creamMarble: new THREE.MeshStandardMaterial({
      map: marbleMap,
      color: '#dfd3be',
      roughness: 0.38,
      metalness: 0.04,
    }),
    parchment: new THREE.MeshStandardMaterial({
      color: '#E9DDC8',
      roughness: 0.85,
      metalness: 0.0,
    }),
    burgundyLeather: new THREE.MeshStandardMaterial({
      color: '#561c22',
      roughness: 0.54,
      metalness: 0.04,
    }),
    forestLeather: new THREE.MeshStandardMaterial({
      color: '#1e382b',
      roughness: 0.56,
      metalness: 0.04,
    }),
    navyLeather: new THREE.MeshStandardMaterial({
      color: '#1d2b3f',
      roughness: 0.58,
      metalness: 0.04,
    }),
  };

  return cachedMaterials;
}

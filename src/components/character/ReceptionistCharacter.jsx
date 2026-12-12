import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useLibraryStore } from '../../store/useLibraryStore';

class CharacterErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function enhanceMaterial(mat) {
  if (!mat) return mat;
  const name = (mat.name || '').toLowerCase();

  if (name.includes('skin')) {
    return new THREE.MeshPhysicalMaterial({
      color: mat.color ? mat.color.clone() : new THREE.Color('#e2b696'),
      roughness: 0.62,
      metalness: 0.0,
      sheen: 0.18,
      sheenRoughness: 0.7,
      sheenColor: new THREE.Color('#f0c8b0'),
    });
  }

  if (name.includes('green') || name.includes('lime')) {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1E3A2A'),
      roughness: 0.86,
      metalness: 0.0,
      sheen: 0.45,
      sheenRoughness: 0.72,
      sheenColor: new THREE.Color('#3b614b'),
    });
  }

  if (name.includes('red')) {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6b2818'),
      roughness: 0.56,
      metalness: 0.0,
      sheen: 0.55,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color('#b85d3c'),
    });
  }

  if (name.includes('gold')) {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C5A36A'),
      roughness: 0.26,
      metalness: 0.88,
    });
  }

  if (name.includes('brown')) {
    return new THREE.MeshStandardMaterial({
      color: mat.color ? mat.color.clone() : new THREE.Color('#2a1a12'),
      roughness: 0.44,
      metalness: 0.05,
    });
  }

  return mat;
}

function RiggedReceptionistModel({ quality }) {
  const { scene } = useGLTF('/models/receptionist.glb');
  const bonesRef = useRef({});
  const timeRef = useRef(0);
  const location = useLibraryStore((s) => s.location);

  const deltaQuat = useMemo(() => new THREE.Quaternion(), []);
  const deltaEuler = useMemo(() => new THREE.Euler(), []);

  const { scaleFactor, yOffset } = useMemo(() => {
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);

    const targetHeight = 1.68;
    const scale = size.y > 0.001 ? targetHeight / size.y : 1;
    const offset = -box.min.y * scale;

    return { scaleFactor: scale, yOffset: offset };
  }, [scene]);

  useEffect(() => {
    const bones = {};

    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = true;

        if (!obj.userData.materialsEnhanced) {
          if (Array.isArray(obj.material)) {
            obj.material = obj.material.map(enhanceMaterial);
          } else {
            obj.material = enhanceMaterial(obj.material);
          }
          obj.userData.materialsEnhanced = true;
        }
      }
      if (obj.isBone) {
        bones[obj.name] = obj;
        if (!obj.userData.restQuat) {
          obj.userData.restQuat = obj.quaternion.clone();
        }
      }
    });

    bonesRef.current = bones;
  }, [scene]);

  const applyRelative = (name, rx, ry, rz) => {
    const bones = bonesRef.current;
    const bone = bones[name] || bones[name.replace(/\./g, '')];
    const rest = bone?.userData?.restQuat;
    if (!bone || !rest) return;
    deltaEuler.set(rx, ry, rz);
    deltaQuat.setFromEuler(deltaEuler);
    bone.quaternion.copy(rest).multiply(deltaQuat);
  };

  useFrame((_, delta) => {
    if (location !== 'reception' || quality === 'low') return;
    timeRef.current += delta;
    const t = timeRef.current;
    const breath = Math.sin(t * 1.35);

    // Subtle natural breathing
    applyRelative('Chest', breath * 0.012, 0, 0);

    // Calm upright head facing the visitor
    applyRelative('Neck', 0, Math.sin(t * 0.3) * 0.012, 0);
    applyRelative('Head', 0.02 + breath * 0.005, Math.sin(t * 0.3) * 0.018, 0);

    // Relaxed lowered shoulders
    applyRelative('Shoulder.L', -0.06, 0, -0.04);
    applyRelative('Shoulder.R', -0.06, 0, 0.04);

    // Upper arms relaxed beside torso (verified -X lowers arms cleanly)
    applyRelative('UpperArm.L', -1.14 + breath * 0.008, 0.04, 0.12);
    applyRelative('UpperArm.R', -1.14 + breath * 0.008, -0.04, -0.12);

    // Verified Formal.glb forearm axes: -X tucks inward, -Z (L) / +Z (R) bends elbow naturally forward
    applyRelative('LowerArm.L', -0.14, 0.05, -0.34);
    applyRelative('LowerArm.R', -0.14, -0.05, 0.34);

    // Relaxed resting wrists
    applyRelative('Hand.L', 0.04, 0, -0.06);
    applyRelative('Hand.R', 0.04, 0, 0.06);

    // Gently curved resting fingers
    const fingerGroups = ['Index', 'Middle', 'Ring', 'Pinky'];
    fingerGroups.forEach((f, idx) => {
      const extra = idx * 0.03;
      applyRelative(`${f}1.L`, 0, 0, -(0.16 + extra));
      applyRelative(`${f}2.L`, 0, 0, -(0.24 + extra));
      applyRelative(`${f}3.L`, 0, 0, -(0.18 + extra));

      applyRelative(`${f}1.R`, 0, 0, 0.16 + extra);
      applyRelative(`${f}2.R`, 0, 0, 0.24 + extra);
      applyRelative(`${f}3.R`, 0, 0, 0.18 + extra);
    });

    applyRelative('Thumb1.L', 0.12, 0, -0.1);
    applyRelative('Thumb2.L', 0.08, 0, -0.12);
    applyRelative('Thumb1.R', 0.12, 0, 0.1);
    applyRelative('Thumb2.R', 0.08, 0, 0.12);
  });

  return (
    <group position={[0, yOffset, -4.65]} scale={scaleFactor}>
      <primitive object={scene} />
    </group>
  );
}

export function ReceptionistCharacter({ quality = 'high' }) {
  return (
    <CharacterErrorBoundary>
      <Suspense fallback={null}>
      <RiggedReceptionistModel quality={quality} />
      </Suspense>
    </CharacterErrorBoundary>
  );
}


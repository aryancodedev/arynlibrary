import { Html, Text } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLibraryStore } from '../../store/useLibraryStore';
import { getLibraryMaterials } from '../../utils/libraryMaterials';
import { BookPageContent } from './BookPageContent';

/**
 * Generates a subdivided 3D page mesh with natural spine arch,
 * subtle mid-page dip, outer-edge lift, and organic paper unevenness.
 */
function createCurvedPageGeometry(pageW, pageH, side) {
  // The extra subdivisions are intentional: the paper needs enough vertices
  // for a soft spine fold and a readable travelling wave, not a faceted card.
  const geo = new THREE.PlaneGeometry(pageW, pageH, 42, 30);
  const sign = side === 'right' ? 1 : -1;
  geo.translate((sign * pageW) / 2, 0, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = Math.abs(x) / pageW; // 0 at spine, 1 at outer edge
    const v = (y + pageH / 2) / pageH; // 0 bottom, 1 top

    const spineArch = (1 - Math.cos(u * Math.PI * 0.5)) * 0.019;
    const midDip = -Math.sin(u * Math.PI) * 0.008;
    const outerLift = Math.pow(u, 3.1) * 0.018;
    const wave = Math.sin(v * Math.PI * 2.15 + u * 5.4) * 0.0025 * (0.2 + u);
    const unevenness =
      Math.sin(v * Math.PI * 3.0 + u * 2.5) * 0.0012 * u +
      Math.sin(u * Math.PI * 4.0 + v * 1.7) * 0.0008;

    // A shallow diagonal bias keeps the page from looking mathematically
    // symmetrical while remaining subtle at visitor-camera distance.
    pos.setZ(i, spineArch + midDip + outerLift + wave + unevenness);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createPortraitPageGeometry(pageW, pageH, side) {
  const geo = new THREE.PlaneGeometry(pageW, pageH, 42, 30);
  const sign = side === 'right' ? 1 : -1;
  geo.translate((sign * pageW) / 2, 0, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    // The portrait is intentionally flat and full bleed. The surrounding
    // spread remains curved, but no page edge can intrude into the photograph.
    pos.setZ(i, 0);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Loads the portrait as a native Three.js texture so it stays attached to the
 * subdivided page mesh. Native loading is more reliable here than routing the
 * image through an intermediate HTML canvas.
 */
function usePortraitPageTexture(imageSrc, name, role, enabled, anisotropy = 1) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (!enabled || !imageSrc) {
      setTexture(null);
      return;
    }

    let disposed = false;
    const loader = new THREE.TextureLoader();
    const tex = loader.load(
      imageSrc,
      (loadedTexture) => {
        if (disposed) {
          loadedTexture.dispose();
          return;
        }
        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        loadedTexture.anisotropy = anisotropy;
        loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTexture.magFilter = THREE.LinearFilter;
        loadedTexture.generateMipmaps = true;
        loadedTexture.needsUpdate = true;
        setTexture(loadedTexture);
      },
      undefined,
      () => {
        if (!disposed) setTexture(null);
      }
    );

    return () => {
      disposed = true;
      tex.dispose();
    };
  }, [enabled, imageSrc, name, role, anisotropy]);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  return texture;
}

function TurningPage3D({ direction, pageW, pageH, texture, onComplete, reducedMotion }) {
  const meshRef = useRef();
  const shadowRef = useRef();
  const progressRef = useRef({ value: direction === 'next' ? 0 : 1 });

  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(pageW, pageH, 42, 30);
    geo.translate(pageW / 2, 0, 0);
    const base = new Float32Array(geo.attributes.position.array);
    return { geometry: geo, basePositions: base };
  }, [pageW, pageH]);

  useEffect(() => {
    const start = direction === 'next' ? 0 : 1;
    const end = direction === 'next' ? 1 : 0;
    progressRef.current.value = start;

    const tween = gsap.to(progressRef.current, {
      value: end,
      duration: reducedMotion ? 0.05 : 0.92,
      ease: 'power2.inOut',
      onComplete,
    });

    return () => {
      tween.kill();
      geometry.dispose();
    };
  }, [direction, onComplete, reducedMotion, geometry]);

  useFrame(() => {
    if (!meshRef.current) return;
    const p = progressRef.current.value;
    const posAttr = geometry.attributes.position;

    const turn = direction === 'next' ? p : 1 - p;
    const waveAmp = Math.sin(turn * Math.PI);
    const dirSign = direction === 'next' ? 1 : -1;

    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      const bx = basePositions[ix];
      const by = basePositions[ix + 1];
      const u = bx / pageW;
      const v = (by + pageH / 2) / pageH;

      // The spine is the hinge. The outer corner leads the turn, while the
      // bend travels inward as a changing cylindrical section of paper.
      const cornerLead = Math.pow(u, 1.7) * (0.25 + 0.75 * (1 - v * 0.38));
      const curl = cornerLead * waveAmp;
      const angle = (turn * Math.PI - curl * 0.72) * dirSign;
      const bendRadius = pageW / Math.max(Math.PI, Math.abs(angle) + 0.3);
      const wavePhase = u * Math.PI * 3.5 - turn * Math.PI * 4.2 + (v - 0.5) * 2.0;
      const travellingWave = Math.sin(wavePhase) * 0.026 * u * waveAmp;
      const verticalFlex = Math.sin(wavePhase * 0.82) * 0.011 * u * waveAmp;
      const edgeLift = Math.pow(u, 2.8) * 0.025 * Math.sin(turn * Math.PI);
      const radial = bx + bendRadius * (1 - Math.cos(curl * 0.95));

      posAttr.setXYZ(
        i,
        Math.cos(angle) * radial,
        by + verticalFlex + edgeLift * (0.3 + 0.7 * (1 - v)),
        -Math.sin(angle) * radial + travellingWave + 0.022
      );
    }

    posAttr.needsUpdate = true;
    geometry.computeVertexNormals();

    // Moving shadow beneath the bending page
    if (shadowRef.current) {
      shadowRef.current.material.opacity = waveAmp * 0.28;
      shadowRef.current.position.x = (0.5 - turn) * pageW * 0.72;
      shadowRef.current.scale.set(0.72 + waveAmp * 0.38, 1, 1);
    }
  });

  return (
    <group>
      <mesh ref={shadowRef} position={[0, -pageH * 0.03, 0.012]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[pageW * 0.85, pageH * 0.96]} />
        <meshBasicMaterial color="#18100b" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#F3E8D2"
          map={texture || null}
          roughness={0.7}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function InteractiveBook({ book }) {
  const { camera, size, gl } = useThree();
  const groupRef = useRef();
  const leftWingRef = useRef();
  const rightWingRef = useRef();
  const timelineRef = useRef(null);
  const pendingPageRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [turningDir, setTurningDir] = useState(null);

  const location = useLibraryStore((s) => s.location);
  const navigationStatus = useLibraryStore((s) => s.navigationStatus);
  const animationStatus = useLibraryStore((s) => s.animationStatus);
  const selectedBookId = useLibraryStore((s) => s.selectedBookId);
  const bookState = useLibraryStore((s) => s.bookState);
  const currentPage = useLibraryStore((s) => s.currentPage);
  const setCurrentPage = useLibraryStore((s) => s.setCurrentPage);
  const reducedMotion = useLibraryStore((s) => s.reducedMotion);
  const qualityLevel = useLibraryStore((s) => s.qualityLevel);
  const selectBook = useLibraryStore((s) => s.selectBook);
  const setBookState = useLibraryStore((s) => s.setBookState);
  const setAnimationStatus = useLibraryStore((s) => s.setAnimationStatus);
  const closeBook = useLibraryStore((s) => s.closeBook);
  const finishBookClose = useLibraryStore((s) => s.finishBookClose);
  const navigateTo = useLibraryStore((s) => s.navigateTo);

  const mats = useMemo(() => getLibraryMaterials(), []);
  const [w, h, d] = book.dimensions;

  const pageW = 0.31;
  const pageH = 0.44;
  const pageDepth = 0.014;
  const pageDistanceFactor = 0.4;

  const leftCurvedGeo = useMemo(() => createCurvedPageGeometry(pageW, pageH, 'left'), []);
  const rightCurvedGeo = useMemo(() => createCurvedPageGeometry(pageW, pageH, 'right'), []);
  const rightPortraitGeo = useMemo(
    () => createPortraitPageGeometry(pageW, pageH, 'right'),
    []
  );

  useEffect(() => {
    return () => {
      leftCurvedGeo.dispose();
      rightCurvedGeo.dispose();
      rightPortraitGeo.dispose();
    };
  }, [leftCurvedGeo, rightCurvedGeo, rightPortraitGeo]);

  const isThisSelected = selectedBookId === book.id;
  const isOpen = isThisSelected && bookState === 'open';
  const isSelectable =
    location === book.destination &&
    navigationStatus === 'idle' &&
    animationStatus === 'idle' &&
    !selectedBookId;

  const spreads = book.spreads || [];
  const activeSpread = spreads[currentPage] || spreads[0];
  const isPortraitRight = Boolean(isOpen && activeSpread?.right?.type === 'portrait');
  const portraitAnisotropy = Math.min(
    qualityLevel === 'high' ? 8 : 2,
    gl.capabilities.getMaxAnisotropy()
  );

  const portraitTexture = usePortraitPageTexture(
    activeSpread?.right?.imageSrc,
    activeSpread?.right?.captionName,
    activeSpread?.right?.captionRole,
    isPortraitRight,
    portraitAnisotropy
  );
  const isPortraitLeft = Boolean(isOpen && activeSpread?.left?.type === 'portrait');
  const leftPortraitTexture = usePortraitPageTexture(
    activeSpread?.left?.imageSrc,
    activeSpread?.left?.captionName,
    activeSpread?.left?.captionRole,
    isPortraitLeft,
    portraitAnisotropy
  );

  const handleTurnNext = useCallback(() => {
    if (turningDir || currentPage >= spreads.length - 1) return;
    pendingPageRef.current = currentPage + 1;
    setTurningDir('next');
  }, [turningDir, currentPage, spreads.length]);

  const handleTurnPrev = useCallback(() => {
    if (turningDir || currentPage <= 0) return;
    pendingPageRef.current = currentPage - 1;
    setTurningDir('prev');
  }, [turningDir, currentPage]);

  const handleTurnComplete = useCallback(() => {
    if (pendingPageRef.current !== null) {
      setCurrentPage(pendingPageRef.current);
      pendingPageRef.current = null;
    }
    setTurningDir(null);
  }, [setCurrentPage]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !turningDir) {
        closeBook();
      } else if (e.key === 'ArrowRight') {
        handleTurnNext();
      } else if (e.key === 'ArrowLeft') {
        handleTurnPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, turningDir, handleTurnNext, handleTurnPrev, closeBook]);

  useEffect(() => {
    if (!groupRef.current || isThisSelected) return;
    const basePos = new THREE.Vector3(...book.position);
    const forward = new THREE.Vector3(0, 0, hovered && isSelectable ? 0.09 : 0).applyEuler(
      new THREE.Euler(...book.rotation)
    );
    const target = basePos.add(forward);

    gsap.to(groupRef.current.position, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: reducedMotion ? 0.01 : 0.25,
      ease: 'power2.out',
    });
  }, [hovered, isSelectable, isThisSelected, book.position, book.rotation, reducedMotion]);

  useEffect(() => {
    if (!isThisSelected || !groupRef.current || !leftWingRef.current || !rightWingRef.current) {
      return;
    }

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const dur = (val) => (reducedMotion ? 0.01 : val);

    if (bookState === 'extracting') {
      const slotPos = new THREE.Vector3(...book.position);
      const slotEuler = new THREE.Euler(...book.rotation);
      const extractOffset = new THREE.Vector3(0, 0, 0.48).applyEuler(slotEuler);
      const extractedPos = slotPos.clone().add(extractOffset);

      const isMobileView = size.width < 640;
      const aspect = size.width / Math.max(size.height, 1);
      const readDist = isMobileView ? (aspect < 0.68 ? 1.48 : 1.3) : 0.74;
      const camForward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      const readPos = camera.position.clone().add(camForward.multiplyScalar(readDist));
      const readEuler = new THREE.Euler().setFromQuaternion(camera.quaternion);

      const tl = gsap.timeline({
        onComplete: () => {
          setBookState('open');
          setAnimationStatus('idle');
        },
      });

      tl.to(groupRef.current.position, {
        x: extractedPos.x,
        y: extractedPos.y,
        z: extractedPos.z,
        duration: dur(0.45),
        ease: 'power2.out',
      })
        .to(groupRef.current.position, {
          x: readPos.x,
          y: readPos.y,
          z: readPos.z,
          duration: dur(0.75),
          ease: 'power2.inOut',
        })
        .to(
          groupRef.current.rotation,
          {
            x: readEuler.x,
            y: readEuler.y,
            z: readEuler.z,
            duration: dur(0.75),
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(leftWingRef.current.rotation, {
          y: 0.16,
          duration: dur(0.55),
          ease: 'power2.out',
        })
        .to(
          rightWingRef.current.rotation,
          {
            y: -0.16,
            duration: dur(0.55),
            ease: 'power2.out',
          },
          '<'
        );

      timelineRef.current = tl;
    }

    if (bookState === 'closing') {
      setTurningDir(null);
      const tl = gsap.timeline({
        onComplete: () => {
          finishBookClose();
          navigateTo('reception');
        },
      });

      tl.to(leftWingRef.current.rotation, {
        y: Math.PI,
        duration: dur(0.4),
        ease: 'power2.inOut',
      })
        .to(
          rightWingRef.current.rotation,
          {
            y: 0,
            duration: dur(0.4),
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(groupRef.current.position, {
          x: book.position[0],
          y: book.position[1],
          z: book.position[2],
          duration: dur(0.65),
          ease: 'power2.inOut',
        })
        .to(
          groupRef.current.rotation,
          {
            x: book.rotation[0],
            y: book.rotation[1],
            z: book.rotation[2],
            duration: dur(0.65),
            ease: 'power2.inOut',
          },
          '<'
        );

      timelineRef.current = tl;
    }

    return () => {
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, [
    isThisSelected,
    bookState,
    book.position,
    book.rotation,
    camera,
    size.width,
    size.height,
    reducedMotion,
    setBookState,
    setAnimationStatus,
    finishBookClose,
    navigateTo,
  ]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isSelectable) return;
    document.body.style.cursor = 'auto';
    selectBook(book.id);
  };

  return (
    <group
      ref={groupRef}
      position={book.position}
      rotation={book.rotation}
      onPointerOver={(e) => {
        if (!isSelectable) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={handleClick}
    >
      {/* Closed Shelf Representation */}
      {!isThisSelected && (
        <group>
          <mesh position={[w * 0.45, 0, 0]} castShadow>
            <boxGeometry args={[0.015, h, d]} />
            <meshStandardMaterial
              color={book.color}
              roughness={0.5}
              emissive={hovered && isSelectable ? '#C5A36A' : '#000000'}
              emissiveIntensity={hovered && isSelectable ? 0.25 : 0}
            />
          </mesh>
          <mesh position={[-w * 0.45, 0, 0]} castShadow>
            <boxGeometry args={[0.015, h, d]} />
            <meshStandardMaterial
              color={book.color}
              roughness={0.5}
              emissive={hovered && isSelectable ? '#C5A36A' : '#000000'}
              emissiveIntensity={hovered && isSelectable ? 0.25 : 0}
            />
          </mesh>
          <mesh position={[0, 0, -d / 2]} castShadow>
            <boxGeometry args={[w, h, 0.018]} />
            <meshStandardMaterial
              color={book.color}
              roughness={0.5}
              emissive={hovered && isSelectable ? '#C5A36A' : '#000000'}
              emissiveIntensity={hovered && isSelectable ? 0.25 : 0}
            />
          </mesh>
          <mesh position={[0, h * 0.22, d / 2 + 0.005]} material={mats.antiqueBrass}>
            <boxGeometry args={[w * 0.78, 0.07, 0.01]} />
          </mesh>
          <mesh position={[0, 0, 0]} material={mats.parchment}>
            <boxGeometry args={[w * 0.72, h * 0.94, d * 0.94]} />
          </mesh>
          {book.id === 'about-volume' && (
            <>
              {[1, -1].map((face) => (
                <group
                  key={face}
                  position={[face * (w / 2 + 0.012), 0, 0]}
                  rotation={[0, face * Math.PI / 2, 0]}
                >
                  <Text
                    position={[0, 0.08, 0]}
                    fontSize={0.025}
                    maxWidth={0.25}
                    lineHeight={1.1}
                    letterSpacing={0.04}
                    color="#E5D7BE"
                    anchorX="center"
                    anchorY="middle"
                  >
                    CHRONICLE
                  </Text>
                  <Text
                    position={[0, 0.015, 0]}
                    fontSize={0.022}
                    maxWidth={0.25}
                    lineHeight={1.1}
                    letterSpacing={0.02}
                    color="#E5D7BE"
                    anchorX="center"
                    anchorY="middle"
                  >
                    OF THE ARCHITECT
                  </Text>
                  <Text
                    position={[0, -0.075, 0]}
                    fontSize={0.014}
                    letterSpacing={0.08}
                    color="#C5A36A"
                    anchorX="center"
                    anchorY="middle"
                  >
                    ARYAN THAKUR
                  </Text>
                </group>
              ))}
            </>
          )}
          {book.spineLabel && (
            <>
              {[1, -1].map((face) => (
                <group
                  key={`${book.id}-${face}`}
                  position={[face * (w / 2 + 0.012), 0, 0]}
                  rotation={[0, face * Math.PI / 2, 0]}
                >
                  <Text
                    position={[0, 0.08, 0]}
                    fontSize={0.023}
                    maxWidth={0.29}
                    lineHeight={1.05}
                    letterSpacing={0.025}
                    color="#E5D7BE"
                    anchorX="center"
                    anchorY="middle"
                  >
                    {book.spineLabel}
                  </Text>
                  <Text
                    position={[0, -0.06, 0]}
                    fontSize={0.012}
                    letterSpacing={0.08}
                    color="#C5A36A"
                    anchorX="center"
                    anchorY="middle"
                  >
                    PROJECTS
                  </Text>
                </group>
              ))}
            </>
          )}
        </group>
      )}

      {/* Open Two-Page 3D Curved Spread */}
      <group visible={isThisSelected}>
        <mesh position={[0, 0, -0.014]} castShadow>
          <boxGeometry args={[0.032, pageH + 0.032, 0.018]} />
          <meshStandardMaterial color={book.color} roughness={0.5} />
        </mesh>

        {/* Wavy 3D Turning Page Mesh */}
        {isOpen && turningDir && (
          <TurningPage3D
            direction={turningDir}
            pageW={pageW}
            pageH={pageH}
            texture={turningDir === 'next' ? portraitTexture : leftPortraitTexture}
            reducedMotion={reducedMotion}
            onComplete={handleTurnComplete}
          />
        )}

        {/* Left Wing */}
        <group ref={leftWingRef} position={[0, 0, 0]} rotation={[0, Math.PI, 0]}>
          <mesh position={[-pageW / 2 - 0.008, 0, -0.014]} castShadow>
            <boxGeometry args={[pageW + 0.028, pageH + 0.032, 0.012]} />
            <meshStandardMaterial color={book.color} roughness={0.52} />
          </mesh>
          {/* Individual curved sheets keep the page block readable from an angle. */}
          {!isPortraitRight && [0, 1, 2, 3].map((layer) => (
            <mesh
              key={layer}
              geometry={leftCurvedGeo}
              position={[layer * 0.0012, 0, -0.008 + layer * 0.0028]}
              material={mats.parchment}
              scale={[1 - layer * 0.008, 1 - layer * 0.006, 1]}
            />
          ))}
          {/* Curved 3D Parchment Top Page */}
          <mesh geometry={leftCurvedGeo} position={[0, 0, 0.003]} receiveShadow>
            <meshStandardMaterial color="#F1E8D8" roughness={0.82} metalness={0.02} />
          </mesh>
          {isOpen && activeSpread && (
            <group position={[-pageW / 2, 0, pageDepth / 2 + 0.011]}>
              <Html transform distanceFactor={pageDistanceFactor} zIndexRange={[40, 0]}>
                <BookPageContent
                  side="left"
                  pageData={activeSpread.left}
                  pageIndex={currentPage}
                  totalPages={spreads.length}
                  isTurning={Boolean(turningDir)}
                  onPrev={handleTurnPrev}
                  onNext={handleTurnNext}
                  onClose={closeBook}
                />
              </Html>
            </group>
          )}
        </group>

        {/* Right Wing */}
        <group ref={rightWingRef} position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <mesh position={[pageW / 2 + 0.008, 0, -0.014]} castShadow>
            <boxGeometry args={[pageW + 0.028, pageH + 0.032, 0.012]} />
            <meshStandardMaterial color={book.color} roughness={0.52} />
          </mesh>
          {/* Individual curved sheets keep the page block readable from an angle. */}
          {[0, 1, 2, 3].map((layer) => (
            <mesh
              key={layer}
              geometry={rightCurvedGeo}
              position={[-layer * 0.0012, 0, -0.008 + layer * 0.0028]}
              material={mats.parchment}
              scale={[1 - layer * 0.008, 1 - layer * 0.006, 1]}
            />
          ))}
          {/* Curved 3D Right Page (renders portrait texture directly onto curved geometry!) */}
          <mesh
            geometry={isPortraitRight ? rightPortraitGeo : rightCurvedGeo}
            position={[0, 0, isPortraitRight ? 0.028 : 0.003]}
            receiveShadow
            visible={!isPortraitRight || Boolean(portraitTexture)}
            renderOrder={isPortraitRight ? 20 : 0}
          >
            {isPortraitRight && portraitTexture ? (
              <meshBasicMaterial
                map={portraitTexture}
                side={THREE.DoubleSide}
                toneMapped={false}
                depthTest={false}
                depthWrite={false}
              />
            ) : (
              <meshStandardMaterial color="#F1E8D8" roughness={0.82} metalness={0.02} />
            )}
          </mesh>
          {isOpen && activeSpread && (
            <group position={[pageW / 2, 0, pageDepth / 2 + 0.011]}>
              <Html transform distanceFactor={pageDistanceFactor} zIndexRange={[40, 0]}>
                <BookPageContent
                  side="right"
                  pageData={activeSpread.right}
                  pageIndex={currentPage}
                  totalPages={spreads.length}
                  isTurning={Boolean(turningDir)}
                  has3DPortrait={Boolean(isPortraitRight && portraitTexture)}
                  onPrev={handleTurnPrev}
                  onNext={handleTurnNext}
                  onClose={closeBook}
                />
              </Html>
            </group>
          )}
        </group>
      </group>
    </group>
  );
}

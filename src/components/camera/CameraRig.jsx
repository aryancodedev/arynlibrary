import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  getMobileAdjustedPosition,
  SAFE_HUB_WAYPOINT,
  WAYPOINTS,
} from '../../data/waypoints';
import { useLibraryStore } from '../../store/useLibraryStore';

export function CameraRig({ isMobile }) {
  const { camera } = useThree();
  const rigPosRef = useRef(new THREE.Vector3(...WAYPOINTS.entrance.position));
  const targetPosRef = useRef(new THREE.Vector3(...WAYPOINTS.entrance.target));
  const activeTimelineRef = useRef(null);
  const safetyTimerRef = useRef(null);

  const location = useLibraryStore((s) => s.location);
  const previousLocation = useLibraryStore((s) => s.previousLocation);
  const navigationStatus = useLibraryStore((s) => s.navigationStatus);
  const reducedMotion = useLibraryStore((s) => s.reducedMotion);
  const completeNavigation = useLibraryStore((s) => s.completeNavigation);

  useEffect(() => {
    if (navigationStatus === 'idle') return;

    const wp = WAYPOINTS[location];
    if (!wp) return;

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
      activeTimelineRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const destPos = getMobileAdjustedPosition(wp.position, wp.target, isMobile);
    const destTarget = wp.target;

    const finishTransition = () => {
      const modeMap = {
        reception: 'dialogue',
        about: 'shelf_browse',
        projects: 'shelf_browse',
        skills: 'shelf_browse',
        contact: 'shelf_browse',
        music: 'music_lounge',
      };
      completeNavigation(modeMap[location] || 'none');
    };

    if (reducedMotion || navigationStatus === 'skipping') {
      rigPosRef.current.set(...destPos);
      targetPosRef.current.set(...destTarget);
      finishTransition();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
        finishTransition();
      },
    });

    const addSegment = (pos, target, duration, ease = 'power2.inOut') => {
      tl.to(rigPosRef.current, {
        x: pos[0],
        y: pos[1],
        z: pos[2],
        duration,
        ease,
      }).to(
        targetPosRef.current,
        {
          x: target[0],
          y: target[1],
          z: target[2],
          duration,
          ease,
        },
        '<'
      );
      return duration;
    };

    let extraDuration = 0;
    const isDirectEntry = previousLocation === 'entrance' && location === 'reception';
    const prevWp = previousLocation ? WAYPOINTS[previousLocation] : null;

    if (isDirectEntry) {
      extraDuration += addSegment([0, 2.2, 6.0], [0, 1.55, -4.65], 1.8, 'power2.in');
    } else {
      // Back out cleanly through the previous aisle before crossing the hall
      if (prevWp?.aisleEntry && location !== previousLocation) {
        extraDuration += addSegment(
          prevWp.aisleEntry.position,
          SAFE_HUB_WAYPOINT.target,
          0.95,
          'power2.in'
        );
      }
      if (prevWp?.preRoute && location === 'reception') {
        extraDuration += addSegment(
          prevWp.preRoute.position,
          WAYPOINTS.reception.target,
          0.95,
          'sine.inOut'
        );
      }

      if (wp.preRoute) {
        extraDuration += addSegment(
          wp.preRoute.position,
          wp.preRoute.target,
          wp.preRoute.duration,
          'sine.inOut'
        );
      }
      if (wp.aisleEntry) {
        extraDuration += addSegment(
          wp.aisleEntry.position,
          wp.aisleEntry.target,
          wp.aisleEntry.duration,
          'power1.inOut'
        );
      }
    }

    const finalEase = isDirectEntry || wp.aisleEntry ? 'power2.out' : 'power2.inOut';
    addSegment(destPos, destTarget, wp.duration, finalEase);

    activeTimelineRef.current = tl;

    const totalMs = (wp.duration + extraDuration) * 1000 + 700;
    safetyTimerRef.current = setTimeout(() => {
      if (useLibraryStore.getState().navigationStatus !== 'idle') {
        rigPosRef.current.set(...destPos);
        targetPosRef.current.set(...destTarget);
        finishTransition();
      }
    }, totalMs);

    return () => {
      tl.kill();
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [location, previousLocation, navigationStatus, reducedMotion, isMobile, completeNavigation]);

  useFrame(() => {
    camera.position.copy(rigPosRef.current);
    camera.lookAt(targetPosRef.current);
  });

  return null;
}

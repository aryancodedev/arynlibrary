/**
 * Detects device graphics capability, mobile viewport, and WebGL support
 * to adapt rendering quality across desktop, laptop, and mobile tiers.
 */
export function detectDeviceTier() {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      dpr: [1, 1.5],
      shadows: true,
      postprocessing: true,
      isMobile: false,
      webglSupported: true,
    };
  }

  let webglSupported = false;
  try {
    const canvas = document.createElement('canvas');
    webglSupported = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    webglSupported = false;
  }

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth < 768;

  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;

  if (!webglSupported) {
    return {
      tier: 'fallback',
      dpr: 1,
      shadows: false,
      postprocessing: false,
      isMobile,
      webglSupported: false,
    };
  }

  if (isMobile || cores <= 4 || memory <= 4) {
    return {
      tier: isMobile ? 'mobile' : 'laptop',
      dpr: isMobile ? [1, 1.25] : [1, 1.5],
      shadows: !isMobile,
      postprocessing: false,
      isMobile,
      webglSupported: true,
    };
  }

  return {
    tier: 'desktop',
    dpr: [1, 2],
    shadows: true,
    postprocessing: true,
    isMobile: false,
    webglSupported: true,
  };
}

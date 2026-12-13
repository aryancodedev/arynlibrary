/**
 * Detects device graphics capability, mobile viewport, and WebGL support
 * to adapt rendering quality across desktop, laptop, and mobile tiers.
 */
export function detectDeviceTier() {
  if (typeof window === 'undefined') {
    return {
      tier: 'high',
      quality: 'high',
      dpr: [1, 1.75],
      shadows: true,
      shadowMapSize: 1024,
      postprocessing: true,
      isMobile: false,
      webglSupported: true,
    };
  }

  let webglSupported = false;
  let maxTextureSize = 2048;
  let maxSamples = 0;
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    webglSupported = Boolean(window.WebGLRenderingContext && context);
    if (context) {
      maxTextureSize = context.getParameter(context.MAX_TEXTURE_SIZE) || maxTextureSize;
      maxSamples = context.MAX_SAMPLES ? context.getParameter(context.MAX_SAMPLES) || 0 : 0;
    }
  } catch {
    webglSupported = false;
  }

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth < 768;

  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const connection = navigator.connection;
  const saveData = Boolean(connection?.saveData);
  const slowNetwork = ['slow-2g', '2g'].includes(connection?.effectiveType);
  const narrowAspect = window.innerWidth / Math.max(window.innerHeight, 1) < 0.68;

  if (!webglSupported) {
    return {
      tier: 'fallback',
      quality: 'low',
      dpr: 1,
      shadows: false,
      shadowMapSize: 256,
      postprocessing: false,
      isMobile,
      webglSupported: false,
    };
  }

  const isBudgetDevice =
    saveData || slowNetwork || cores <= 4 || memory <= 4 || maxTextureSize < 4096 || maxSamples < 4;

  if (isMobile && isBudgetDevice) {
    return {
      tier: 'low',
      quality: 'low',
      dpr: [1, 1.1],
      shadows: false,
      shadowMapSize: 256,
      postprocessing: false,
      isMobile,
      narrowAspect,
      webglSupported: true,
    };
  }

  // A laptop/desktop has enough viewport space to make reduced rendering
  // quality immediately visible. Keep desktop users on the full scene by
  // default; the runtime governor can still step down to medium if needed.
  if (isMobile) {
    return {
      tier: 'medium',
      quality: 'medium',
      dpr: [1, 1.25],
      shadows: false,
      shadowMapSize: 512,
      postprocessing: false,
      isMobile,
      narrowAspect,
      webglSupported: true,
    };
  }

  return {
    tier: 'high',
    quality: 'high',
    dpr: [1, 1.75],
    shadows: true,
    shadowMapSize: 1024,
    postprocessing: true,
    isMobile: false,
    narrowAspect,
    webglSupported: true,
  };
}

export const QUALITY_PROFILES = {
  high: {
    dpr: [1, 1.75],
    shadows: true,
    shadowMapSize: 1024,
    sparkles: 65,
    shelfDensity: 1,
    animateCharacter: true,
  },
  medium: {
    dpr: [1, 1.25],
    shadows: false,
    shadowMapSize: 512,
    sparkles: 24,
    shelfDensity: 0.75,
    animateCharacter: true,
  },
  low: {
    dpr: [1, 1.1],
    shadows: false,
    shadowMapSize: 256,
    sparkles: 8,
    shelfDensity: 0.5,
    animateCharacter: false,
  },
};

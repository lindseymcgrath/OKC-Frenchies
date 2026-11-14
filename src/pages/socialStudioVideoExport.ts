import type React from 'react';
import type {
  CanvasRatio,
  PhotoOverlayLayer,
  ShapeBlockLayer,
  SlideState,
  TextLayer
} from './socialStudioPresets';

export type DrawableMedia = HTMLImageElement | HTMLVideoElement;

export type CanvasQueueEntry =
  | { kind: 'block'; z: number; block: ShapeBlockLayer }
  | { kind: 'text'; z: number; layer: TextLayer }
  | { kind: 'overlay'; z: number; overlay: PhotoOverlayLayer };

export type CachedShadowSprite = {
  canvas: HTMLCanvasElement;
  pad: number;
  w: number;
  h: number;
};

export interface ReadyVideoExport {
  file: File;
  url: string;
  fileName: string;
  ext: string;
}

export const getDrawableDims = (m: DrawableMedia | null): { w: number; h: number } => {
  if (!m) return { w: 0, h: 0 };
  if (m instanceof HTMLVideoElement) {
    return { w: m.videoWidth, h: m.videoHeight };
  }
  return { w: m.naturalWidth, h: m.naturalHeight };
};

export const loadVideoElement = (src: string, muted = true): Promise<HTMLVideoElement | null> =>
  new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const vid = document.createElement('video');
    if (/^https?:\/\//i.test(src)) vid.crossOrigin = 'anonymous';
    vid.muted = muted;
    vid.playsInline = true;
    vid.preload = 'auto';
    let settled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const finish = (res: HTMLVideoElement | null) => {
      if (settled) return;
      settled = true;
      if (timerId !== null) clearTimeout(timerId);
      vid.onloadeddata = null;
      vid.oncanplay = null;
      vid.onerror = null;
      resolve(res);
    };
    const onReady = () => {
      if (vid.videoWidth > 0 && vid.readyState >= 2) finish(vid);
    };
    vid.onloadeddata = onReady;
    vid.oncanplay = onReady;
    vid.onerror = () => finish(null);
    vid.src = src;
    vid.load();
    if (vid.videoWidth > 0 && vid.readyState >= 2) {
      finish(vid);
      return;
    }
    timerId = setTimeout(() => finish(vid.videoWidth > 0 ? vid : null), 8000);
  });

/** Resolves a finite duration in seconds for an HTMLVideoElement, handling Infinity duration on WebM/blob streams. */
export const resolveFiniteVideoDuration = async (
  vid: HTMLVideoElement
): Promise<number | null> => {
  if (vid.readyState < 1) {
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(t);
        vid.removeEventListener('loadedmetadata', finish);
        vid.removeEventListener('durationchange', finish);
        vid.removeEventListener('canplay', finish);
        vid.removeEventListener('error', finish);
        resolve();
      };
      const t = setTimeout(finish, 4000);
      vid.addEventListener('loadedmetadata', finish);
      vid.addEventListener('durationchange', finish);
      vid.addEventListener('canplay', finish);
      vid.addEventListener('error', finish);
    });
  }

  if (vid.duration === Infinity) {
    const prevMuted = vid.muted;
    vid.muted = true;
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(t);
        vid.removeEventListener('durationchange', finish);
        vid.removeEventListener('seeked', finish);
        vid.removeEventListener('timeupdate', finish);
        resolve();
      };
      const t = setTimeout(finish, 1500);
      vid.addEventListener('durationchange', finish);
      vid.addEventListener('seeked', finish);
      vid.addEventListener('timeupdate', finish);
      try {
        vid.currentTime = 1e101;
      } catch {
        finish();
      }
    });
    vid.muted = prevMuted;
  }

  return Number.isFinite(vid.duration) && vid.duration > 0.05 ? vid.duration : null;
};

/** Pauses, normalizes playbackRate, seeks to t=0, and waits until frame 0 is decoded and drawable. */
export const seekVideoToStartAndReady = async (vid: HTMLVideoElement): Promise<void> => {
  try {
    vid.pause();
  } catch {
    // Ignore pause errors on detached elements
  }
  vid.playbackRate = 1;
  vid.defaultPlaybackRate = 1;

  if (vid.seeking || Math.abs(vid.currentTime) > 0.01) {
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(t);
        vid.removeEventListener('seeked', finish);
        resolve();
      };
      const t = setTimeout(finish, 2000);
      vid.addEventListener('seeked', finish, { once: true });
      try {
        vid.currentTime = 0;
      } catch {
        finish();
      }
    });
  }

  if (vid.readyState < 2) {
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(t);
        vid.removeEventListener('loadeddata', finish);
        vid.removeEventListener('canplay', finish);
        resolve();
      };
      const t = setTimeout(finish, 2500);
      vid.addEventListener('loadeddata', finish, { once: true });
      vid.addEventListener('canplay', finish, { once: true });
      if (vid.readyState >= 2) finish();
    });
  }
};

const roundRectPath = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  tl: number,
  tr: number,
  br: number,
  bl: number
) => {
  const maxR = Math.min(w / 2, h / 2);
  const rtl = Math.min(tl, maxR);
  const rtr = Math.min(tr, maxR);
  const rbr = Math.min(br, maxR);
  const rbl = Math.min(bl, maxR);
  ctx.beginPath();
  ctx.moveTo(x + rtl, y);
  ctx.lineTo(x + w - rtr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rtr);
  ctx.lineTo(x + w, y + h - rbr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rbr, y + h);
  ctx.lineTo(x + rbl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rbl);
  ctx.lineTo(x, y + rtl);
  ctx.quadraticCurveTo(x, y, x + rtl, y);
  ctx.closePath();
};

const createHollowDropShadowCanvas = (
  w: number,
  h: number,
  radTL: number,
  radBR: number,
  shadowColor: string,
  blur: number,
  offsetY: number,
  fillInteriorHex?: string
): CachedShadowSprite | null => {
  if (w <= 0 || h <= 0) return null;
  const pad = Math.ceil(blur * 2 + Math.abs(offsetY) + 8);
  const sc = document.createElement('canvas');
  sc.width = Math.max(1, Math.ceil(w) + pad * 2);
  sc.height = Math.max(1, Math.ceil(h) + pad * 2);
  const sCtx = sc.getContext('2d');
  if (!sCtx) return null;

  sCtx.save();
  sCtx.shadowColor = shadowColor;
  sCtx.shadowBlur = blur;
  sCtx.shadowOffsetY = offsetY;
  roundRectPath(sCtx, pad, pad, w, h, radTL, radTL, radBR, radBR);
  sCtx.fillStyle = fillInteriorHex || '#000000';
  sCtx.fill();
  sCtx.restore();

  sCtx.save();
  sCtx.shadowColor = 'transparent';
  sCtx.shadowBlur = 0;
  sCtx.shadowOffsetY = 0;
  roundRectPath(sCtx, pad, pad, w, h, radTL, radTL, radBR, radBR);
  if (fillInteriorHex) {
    sCtx.fillStyle = fillInteriorHex;
    sCtx.fill();
  } else {
    sCtx.globalCompositeOperation = 'destination-out';
    sCtx.fillStyle = '#000000';
    sCtx.fill();
  }
  sCtx.restore();

  return { canvas: sc, pad, w, h };
};

const drawDynamicVideoOverlayWithShadow = (
  ctx: CanvasRenderingContext2D,
  ov: PhotoOverlayLayer,
  overlayMediaMap: Map<string, DrawableMedia>,
  cachedShadow: CachedShadowSprite | null
) => {
  const ovMedia = overlayMediaMap.get(ov.id) || null;
  const ovDims = getDrawableDims(ovMedia);
  const ovReady =
    ovMedia &&
    ovDims.w > 0 &&
    ovDims.h > 0 &&
    !(ovMedia instanceof HTMLVideoElement && ovMedia.readyState < 2);
  if (!ovReady || !ovMedia) return;

  ctx.save();
  ctx.globalAlpha = Math.max(0.05, Math.min(1, ov.opacity ?? 1));
  ctx.translate(ov.x, ov.y);
  if (ov.rotation) ctx.rotate((ov.rotation * Math.PI) / 180);

  const outerW = ov.width;
  const outerH = ov.shape === 'circle' ? ov.width : ov.height;
  const ox = -outerW / 2;
  const oy = -outerH / 2;

  if (ov.shape === 'cutout') {
    const containScale = Math.min(outerW / ovDims.w, outerH / ovDims.h) * (ov.zoom || 1);
    const dw = ovDims.w * containScale;
    const dh = ovDims.h * containScale;
    const dx = -dw / 2 + (ov.panX || 0);
    const dy = -dh / 2 + (ov.panY || 0);
    if (ov.shadow !== false && cachedShadow) {
      ctx.drawImage(cachedShadow.canvas, dx - cachedShadow.pad, dy - cachedShadow.pad);
    }
    ctx.drawImage(ovMedia, dx, dy, dw, dh);
    ctx.restore();
    return;
  }

  const radTL =
    ov.shape === 'circle'
      ? outerW / 2
      : ov.shape === 'arch'
        ? Math.round(outerW / 2)
        : ov.shape === 'rounded'
          ? 36
          : ov.shape === 'polaroid'
            ? 18
            : 0;
  const radBR =
    ov.shape === 'circle'
      ? outerW / 2
      : ov.shape === 'arch'
        ? 28
        : ov.shape === 'rounded'
          ? 36
          : ov.shape === 'polaroid'
            ? 18
            : 0;

  if (ov.shadow && cachedShadow) {
    ctx.drawImage(cachedShadow.canvas, ox - cachedShadow.pad, oy - cachedShadow.pad);
  } else {
    roundRectPath(ctx, ox, oy, outerW, outerH, radTL, radTL, radBR, radBR);
    ctx.fillStyle = ov.borderColor || '#FFFFFF';
    ctx.fill();
  }

  const padSide = ov.shape === 'polaroid' ? Math.max(14, ov.borderWidth + 8) : ov.borderWidth;
  const padBottom =
    ov.shape === 'polaroid' ? Math.max(46, Math.round(outerH * 0.16)) : padSide;
  const iw = Math.max(40, outerW - padSide * 2);
  const ih = Math.max(40, outerH - padSide - padBottom);
  const ix = -outerW / 2 + padSide;
  const iy = -outerH / 2 + padSide;
  const iRadTL = Math.max(0, radTL - padSide * 0.6);
  const iRadBR = Math.max(0, radBR - padSide * 0.6);

  ctx.save();
  if (ov.shape === 'circle') {
    ctx.beginPath();
    ctx.ellipse(0, 0, iw / 2, ih / 2, 0, 0, Math.PI * 2);
    ctx.closePath();
  } else {
    roundRectPath(ctx, ix, iy, iw, ih, iRadTL, iRadTL, iRadBR, iRadBR);
  }
  ctx.clip();
  const coverScale = Math.max(iw / ovDims.w, ih / ovDims.h) * (ov.zoom || 1);
  const dw = ovDims.w * coverScale;
  const dh = ovDims.h * coverScale;
  ctx.drawImage(
    ovMedia,
    ix + (iw - dw) / 2 + (ov.panX || 0),
    iy + (ih - dh) / 2 + (ov.panY || 0),
    dw,
    dh
  );
  ctx.restore();

  if (ov.borderWidth > 0 && ov.shape !== 'polaroid') {
    roundRectPath(ctx, ox, oy, outerW, outerH, radTL, radTL, radBR, radBR);
    ctx.strokeStyle = ov.borderColor || '#FFFFFF';
    ctx.lineWidth = ov.borderWidth;
    ctx.stroke();
  }
  ctx.restore();
};

export interface BuildSandwichCompositorParams {
  slide: SlideState;
  canvasH: number;
  hasPhoto: boolean;
  hasBottomScrim: boolean;
  photoBox: { photoX: number; photoY: number; photoW: number; photoH: number };
  behindQueue: CanvasQueueEntry[];
  exportQueue: CanvasQueueEntry[];
  mainMedia: DrawableMedia | null;
  overlayMediaMap: Map<string, DrawableMedia>;
  clipPhotoWindow: (ctx: CanvasRenderingContext2D) => void;
  paintOuterAndCardBase: (ctx: CanvasRenderingContext2D) => void;
  paintPhotoBackdrop: (ctx: CanvasRenderingContext2D) => void;
  paintPhotoDimAndScrim: (ctx: CanvasRenderingContext2D) => void;
  drawStaticMainMedia: (ctx: CanvasRenderingContext2D, media: DrawableMedia) => void;
  drawStaticQueueEntry: (ctx: CanvasRenderingContext2D, entry: CanvasQueueEntry) => void;
}

/**
 * Pre-composites static chrome, cards, blocks, image overlays, and text pills into offscreen 1080px
 * bitmap layers so video reel export only draws cached canvases + decoded video frames per frame.
 */
export const buildSandwichCompositor = (
  params: BuildSandwichCompositorParams
): ((targetCtx: CanvasRenderingContext2D) => void) => {
  const {
    slide,
    canvasH,
    hasPhoto,
    hasBottomScrim,
    photoBox,
    behindQueue,
    exportQueue,
    mainMedia,
    overlayMediaMap,
    clipPhotoWindow,
    paintOuterAndCardBase,
    paintPhotoBackdrop,
    paintPhotoDimAndScrim,
    drawStaticMainMedia,
    drawStaticQueueEntry
  } = params;

  type CompositorStep =
    | { kind: 'canvas'; canvas: HTMLCanvasElement }
    | { kind: 'behindVideoOverlay'; overlay: PhotoOverlayLayer; getShadow: () => CachedShadowSprite | null }
    | { kind: 'mainVideo' }
    | { kind: 'fgVideoOverlay'; overlay: PhotoOverlayLayer; getShadow: () => CachedShadowSprite | null };

  const steps: CompositorStep[] = [];
  let currentStatic: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; dirty: boolean } | null =
    null;

  const ensureStaticLayer = () => {
    if (currentStatic) return currentStatic;
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = canvasH;
    const cCtx = c.getContext('2d');
    if (!cCtx) return null;
    currentStatic = { canvas: c, ctx: cCtx, dirty: false };
    return currentStatic;
  };

  const flushStaticLayer = () => {
    if (currentStatic && currentStatic.dirty) {
      steps.push({ kind: 'canvas', canvas: currentStatic.canvas });
    }
    currentStatic = null;
  };

  const makeLazyOverlayShadow = (ov: PhotoOverlayLayer) => {
    let cached: CachedShadowSprite | null | undefined;
    return (): CachedShadowSprite | null => {
      if (cached !== undefined) return cached;
      if (ov.shape === 'cutout') {
        if (ov.shadow === false) {
          cached = null;
          return cached;
        }
        const ovMedia = overlayMediaMap.get(ov.id) || null;
        const dims = getDrawableDims(ovMedia);
        if (dims.w <= 0 || dims.h <= 0) return null;
        const containScale = Math.min(ov.width / dims.w, ov.height / dims.h) * (ov.zoom || 1);
        cached = createHollowDropShadowCanvas(
          dims.w * containScale,
          dims.h * containScale,
          0,
          0,
          'rgba(0, 0, 0, 0.44)',
          28,
          14
        );
        return cached;
      }
      if (!ov.shadow) {
        cached = null;
        return cached;
      }
      const outerW = ov.width;
      const outerH = ov.shape === 'circle' ? ov.width : ov.height;
      const radTL =
        ov.shape === 'circle'
          ? outerW / 2
          : ov.shape === 'arch'
            ? Math.round(outerW / 2)
            : ov.shape === 'rounded'
              ? 36
              : ov.shape === 'polaroid'
                ? 18
                : 0;
      const radBR =
        ov.shape === 'circle'
          ? outerW / 2
          : ov.shape === 'arch'
            ? 28
            : ov.shape === 'rounded'
              ? 36
              : ov.shape === 'polaroid'
                ? 18
                : 0;
      cached = createHollowDropShadowCanvas(
        outerW,
        outerH,
        radTL,
        radBR,
        'rgba(20, 28, 24, 0.28)',
        32,
        12,
        ov.borderColor || '#FFFFFF'
      );
      return cached;
    };
  };

  let cachedContainShadow: CachedShadowSprite | null | undefined;
  const getMainContainShadow = (): CachedShadowSprite | null => {
    if (slide.photoFit !== 'contain') return null;
    if (cachedContainShadow !== undefined) return cachedContainShadow;
    const dims = getDrawableDims(mainMedia);
    if (dims.w <= 0 || dims.h <= 0) return null;
    const mediaScale =
      Math.min(photoBox.photoW / dims.w, photoBox.photoH / dims.h) * 0.88 * slide.zoom;
    cachedContainShadow = createHollowDropShadowCanvas(
      dims.w * mediaScale,
      dims.h * mediaScale,
      0,
      0,
      'rgba(0, 0, 0, 0.34)',
      34,
      16
    );
    return cachedContainShadow;
  };

  const baseLayer = ensureStaticLayer();
  if (baseLayer) {
    paintOuterAndCardBase(baseLayer.ctx);
    baseLayer.dirty = true;
  }

  if (hasPhoto) {
    const bgLayer = ensureStaticLayer();
    if (bgLayer) {
      bgLayer.ctx.save();
      clipPhotoWindow(bgLayer.ctx);
      paintPhotoBackdrop(bgLayer.ctx);
      bgLayer.ctx.restore();
      bgLayer.dirty = true;
    }

    if (slide.preset !== 'minimal') {
      for (const entry of behindQueue) {
        if (
          entry.kind === 'overlay' &&
          overlayMediaMap.get(entry.overlay.id) instanceof HTMLVideoElement
        ) {
          flushStaticLayer();
          const getShadow = makeLazyOverlayShadow(entry.overlay);
          getShadow();
          steps.push({ kind: 'behindVideoOverlay', overlay: entry.overlay, getShadow });
        } else {
          const st = ensureStaticLayer();
          if (st) {
            st.ctx.save();
            clipPhotoWindow(st.ctx);
            drawStaticQueueEntry(st.ctx, entry);
            st.ctx.restore();
            st.dirty = true;
          }
        }
      }
    }

    if (mainMedia instanceof HTMLVideoElement) {
      flushStaticLayer();
      getMainContainShadow();
      steps.push({ kind: 'mainVideo' });
    } else if (mainMedia) {
      const st = ensureStaticLayer();
      if (st) {
        st.ctx.save();
        clipPhotoWindow(st.ctx);
        drawStaticMainMedia(st.ctx, mainMedia);
        st.ctx.restore();
        st.dirty = true;
      }
    }

    if (slide.photoDim > 0 || hasBottomScrim) {
      const st = ensureStaticLayer();
      if (st) {
        st.ctx.save();
        clipPhotoWindow(st.ctx);
        paintPhotoDimAndScrim(st.ctx);
        st.ctx.restore();
        st.dirty = true;
      }
    }
  }

  for (const entry of exportQueue) {
    if (
      entry.kind === 'overlay' &&
      overlayMediaMap.get(entry.overlay.id) instanceof HTMLVideoElement
    ) {
      flushStaticLayer();
      const getShadow = makeLazyOverlayShadow(entry.overlay);
      getShadow();
      steps.push({ kind: 'fgVideoOverlay', overlay: entry.overlay, getShadow });
      continue;
    }
    const st = ensureStaticLayer();
    if (!st) continue;
    drawStaticQueueEntry(st.ctx, entry);
    st.dirty = true;
  }

  flushStaticLayer();

  return (targetCtx: CanvasRenderingContext2D) => {
    for (const step of steps) {
      if (step.kind === 'canvas') {
        targetCtx.drawImage(step.canvas, 0, 0);
      } else if (step.kind === 'behindVideoOverlay') {
        targetCtx.save();
        clipPhotoWindow(targetCtx);
        drawDynamicVideoOverlayWithShadow(
          targetCtx,
          step.overlay,
          overlayMediaMap,
          step.getShadow()
        );
        targetCtx.restore();
      } else if (step.kind === 'mainVideo') {
        const mainDims = getDrawableDims(mainMedia);
        const mainReady =
          mainMedia &&
          mainDims.w > 0 &&
          mainDims.h > 0 &&
          !(mainMedia instanceof HTMLVideoElement && mainMedia.readyState < 2);
        if (mainReady && mainMedia) {
          targetCtx.save();
          clipPhotoWindow(targetCtx);
          const isContain = slide.photoFit === 'contain';
          const mediaScale =
            (isContain
              ? Math.min(photoBox.photoW / mainDims.w, photoBox.photoH / mainDims.h) * 0.88
              : Math.max(photoBox.photoW / mainDims.w, photoBox.photoH / mainDims.h)) * slide.zoom;
          const drawW = mainDims.w * mediaScale;
          const drawH = mainDims.h * mediaScale;
          const drawX = photoBox.photoX + (photoBox.photoW - drawW) / 2 + slide.panX;
          const drawY = photoBox.photoY + (photoBox.photoH - drawH) / 2 + slide.panY;
          const rotRad = ((slide.photoRotation || 0) * Math.PI) / 180;
          const hasRot = Math.abs(rotRad) > 0.0001;
          const dx = hasRot ? -drawW / 2 : drawX;
          const dy = hasRot ? -drawH / 2 : drawY;
          if (hasRot) {
            targetCtx.translate(drawX + drawW / 2, drawY + drawH / 2);
            targetCtx.rotate(rotRad);
          }
          if (isContain) {
            const shadow = getMainContainShadow();
            if (shadow) {
              targetCtx.drawImage(shadow.canvas, dx - shadow.pad, dy - shadow.pad);
            } else {
              targetCtx.shadowColor = 'rgba(0, 0, 0, 0.34)';
              targetCtx.shadowBlur = 34;
              targetCtx.shadowOffsetY = 16;
            }
          }
          targetCtx.drawImage(mainMedia, dx, dy, drawW, drawH);
          targetCtx.restore();
        }
      } else {
        drawDynamicVideoOverlayWithShadow(
          targetCtx,
          step.overlay,
          overlayMediaMap,
          step.getShadow()
        );
      }
    }
  };
};

export interface RunVideoReelExportParams {
  activeSlide: SlideState;
  canvasH: number;
  stageVid: HTMLVideoElement | null;
  preferShare: boolean;
  baseSlug: string;
  ratio: CanvasRatio;
  preloadAssets: () => Promise<void>;
  loadImage: (src: string) => Promise<HTMLImageElement | null>;
  buildCompositor: (
    mainMedia: DrawableMedia | null,
    overlayMediaMap: Map<string, DrawableMedia>
  ) => (targetCtx: CanvasRenderingContext2D) => void;
  stopVideoExportRef: React.MutableRefObject<(() => void) | null>;
  setVideoExporting: React.Dispatch<React.SetStateAction<boolean>>;
  setVideoExportProgress: React.Dispatch<React.SetStateAction<number>>;
  setReadyVideoExport: React.Dispatch<React.SetStateAction<ReadyVideoExport | null>>;
}

export const runCompositedVideoReelExport = async (
  params: RunVideoReelExportParams
): Promise<void> => {
  const {
    activeSlide,
    canvasH,
    stageVid,
    preferShare,
    baseSlug,
    ratio,
    preloadAssets,
    loadImage,
    buildCompositor,
    stopVideoExportRef,
    setVideoExporting,
    setVideoExportProgress,
    setReadyVideoExport
  } = params;

  const wasStagePlaying = Boolean(stageVid && !stageVid.paused);
  const prevStageLoop = stageVid?.loop ?? true;
  const prevStageMuted = stageVid?.muted ?? Boolean(activeSlide.videoMuted ?? true);
  const prevStageRate = stageVid?.playbackRate ?? 1;

  // Synchronously unlock playback inside the user's tap gesture without advancing into the clip during awaits
  if (stageVid && activeSlide.preset !== 'no-photo' && activeSlide.videoSrc) {
    try {
      stageVid.loop = false;
      if (stageVid.paused) {
        const unlockPromise = stageVid.play();
        if (unlockPromise) {
          unlockPromise.then(() => { stageVid.pause(); }).catch(() => { });
        }
      } else {
        stageVid.pause();
      }
    } catch {
      // Ignore synchronous play/pause errors
    }
  }

  const preCapturedOverlayState = new Map<
    HTMLVideoElement,
    { prevLoop: boolean; prevMuted: boolean; prevRate: number; wasPaused: boolean }
  >();
  document.querySelectorAll<HTMLVideoElement>('video[data-overlay-video-id]').forEach((el) => {
    preCapturedOverlayState.set(el, {
      prevLoop: el.loop,
      prevMuted: el.muted,
      prevRate: el.playbackRate,
      wasPaused: el.paused
    });
    try {
      if (el.paused) {
        const p = el.play();
        if (p) {
          p.then(() => { el.pause(); }).catch(() => { });
        }
      } else {
        el.pause();
      }
    } catch {
      // Ignore synchronous overlay unlock errors
    }
  });

  await preloadAssets();

  const canvas = document.createElement('canvas') as HTMLCanvasElement & {
    captureStream?: (fps?: number) => MediaStream;
  };
  canvas.width = 1080;
  canvas.height = canvasH;
  canvas.style.cssText =
    'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none;';
  const ctx =
    (canvas.getContext('2d', { alpha: false }) as CanvasRenderingContext2D | null) ||
    canvas.getContext('2d');
  if (!ctx || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
    if (stageVid) {
      stageVid.loop = prevStageLoop;
      stageVid.playbackRate = prevStageRate;
      if (wasStagePlaying) stageVid.play().catch(() => { });
    }
    preCapturedOverlayState.forEach(({ prevLoop, prevMuted, prevRate, wasPaused }, el) => {
      el.loop = prevLoop;
      el.muted = prevMuted;
      el.playbackRate = prevRate;
      if (!wasPaused) el.play().catch(() => { });
    });
    alert('Video reel export requires a modern Safari, Chrome, or Edge browser.');
    return;
  }

  document.body.appendChild(canvas);
  setVideoExporting(true);
  setVideoExportProgress(0);
  setReadyVideoExport((prev) => {
    if (prev?.url) URL.revokeObjectURL(prev.url);
    return null;
  });

  const createdVideosToCleanup: HTMLVideoElement[] = [];
  const mountedTempVideos: HTMLVideoElement[] = [];
  const playbackVideos: HTMLVideoElement[] = [];
  const clonedAudioTracks: MediaStreamTrack[] = [];
  const liveOverlayVideos: Array<{
    el: HTMLVideoElement;
    prevLoop: boolean;
    prevMuted: boolean;
    prevRate: number;
    wasPaused: boolean;
  }> = [];
  let tailTimerId: number | null = null;
  let primaryVidForCleanup: HTMLVideoElement | null = null;
  let onPrimaryEndedForCleanup: (() => void) | null = null;

  try {
    let mainMedia: DrawableMedia | null = null;
    if (activeSlide.preset !== 'no-photo') {
      if (activeSlide.videoSrc) {
        if (stageVid && stageVid.videoWidth > 0) {
          mainMedia = stageVid;
          playbackVideos.push(stageVid);
        } else {
          const mv = await loadVideoElement(activeSlide.videoSrc, Boolean(activeSlide.videoMuted));
          if (mv) {
            mv.style.cssText =
              'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none;';
            document.body.appendChild(mv);
            mountedTempVideos.push(mv);
            createdVideosToCleanup.push(mv);
            playbackVideos.push(mv);
            mainMedia = mv;
          }
        }
      } else if (activeSlide.photoSrc) {
        mainMedia = await loadImage(activeSlide.photoSrc);
      }
    }

    const overlayMediaMap = new Map<string, DrawableMedia>();
    for (const ov of activeSlide.photoOverlays || []) {
      if (ov.visible === false || !ov.src) continue;
      if (ov.mediaType === 'video') {
        const domOvVid = document.querySelector<HTMLVideoElement>(
          `video[data-overlay-video-id="${ov.id}"]`
        );
        if (domOvVid && domOvVid.videoWidth > 0) {
          const captured = preCapturedOverlayState.get(domOvVid);
          liveOverlayVideos.push(
            captured
              ? { el: domOvVid, ...captured }
              : {
                el: domOvVid,
                prevLoop: domOvVid.loop,
                prevMuted: domOvVid.muted,
                prevRate: domOvVid.playbackRate,
                wasPaused: domOvVid.paused
              }
          );
          overlayMediaMap.set(ov.id, domOvVid);
          playbackVideos.push(domOvVid);
        } else {
          const ovVid = await loadVideoElement(ov.src, true);
          if (ovVid) {
            ovVid.style.cssText =
              'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none;';
            document.body.appendChild(ovVid);
            mountedTempVideos.push(ovVid);
            createdVideosToCleanup.push(ovVid);
            playbackVideos.push(ovVid);
            overlayMediaMap.set(ov.id, ovVid);
          }
        }
      } else {
        const ovImg = await loadImage(ov.src);
        if (ovImg) overlayMediaMap.set(ov.id, ovImg);
      }
    }

    // Resolve true finite durations across all videos and select primary timeline driver
    const resolvedDurs = await Promise.all(playbackVideos.map((v) => resolveFiniteVideoDuration(v)));
    let primaryVid: HTMLVideoElement | null = null;
    if (mainMedia instanceof HTMLVideoElement) {
      primaryVid = mainMedia;
    } else if (playbackVideos.length > 0) {
      let bestIdx = 0;
      let bestDur = -1;
      resolvedDurs.forEach((d, idx) => {
        if (d !== null && d > bestDur) {
          bestDur = d;
          bestIdx = idx;
        }
      });
      primaryVid = playbackVideos[bestIdx];
    }

    const primaryIdx = primaryVid ? playbackVideos.indexOf(primaryVid) : -1;
    const resolvedPrimaryDur = primaryIdx >= 0 ? resolvedDurs[primaryIdx] : null;
    const rawPrimaryDur =
      resolvedPrimaryDur ??
      (primaryVid && Number.isFinite(primaryVid.duration) && primaryVid.duration > 0.05
        ? primaryVid.duration
        : null);
    let knownDurationSec: number | null = rawPrimaryDur !== null ? Math.min(600, rawPrimaryDur) : null;

    for (const v of playbackVideos) {
      v.playbackRate = 1;
      v.defaultPlaybackRate = 1;
      if (v === primaryVid) {
        v.loop = false;
        if (v === mainMedia) {
          v.muted = Boolean(activeSlide.videoMuted);
          if (!v.muted) v.volume = 1;
        } else {
          v.muted = true;
        }
      } else {
        v.loop = true;
        v.muted = true;
      }
    }

    // Rewind every video cleanly to 0.00s and wait until frame 0 is decoded before starting MediaRecorder
    await Promise.all(playbackVideos.map((v) => seekVideoToStartAndReady(v)));

    const paintVideoFrame = buildCompositor(mainMedia, overlayMediaMap);
    paintVideoFrame(ctx);

    const stream = canvas.captureStream(30);
    if (mainMedia instanceof HTMLVideoElement && !activeSlide.videoMuted) {
      try {
        const vidAny = mainMedia as HTMLVideoElement & {
          captureStream?: () => MediaStream;
          mozCaptureStream?: () => MediaStream;
        };
        const audioSrcStream = vidAny.captureStream?.() || vidAny.mozCaptureStream?.();
        if (audioSrcStream) {
          audioSrcStream.getAudioTracks().forEach((track) => {
            const outTrack = typeof track.clone === 'function' ? track.clone() : track;
            if (outTrack !== track) clonedAudioTracks.push(outTrack);
            stream.addTrack(outTrack);
          });
        }
      } catch {
        // Audio track capture not supported on this browser; export video silently
      }
    }

    const hasAudioTrack = stream.getAudioTracks().length > 0;
    const mimeCandidates = hasAudioTrack
      ? [
        'video/mp4;codecs=avc1.64002A,mp4a.40.2',
        'video/mp4;codecs=avc1.4D402A,mp4a.40.2',
        'video/mp4;codecs=avc1.42E02A,mp4a.40.2',
        'video/mp4;codecs=avc1.640028,mp4a.40.2',
        'video/mp4;codecs=avc1.42E028,mp4a.40.2',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm'
      ]
      : [
        'video/mp4;codecs=avc1.64002A',
        'video/mp4;codecs=avc1.4D402A',
        'video/mp4;codecs=avc1.42E02A',
        'video/mp4;codecs=avc1.640028',
        'video/mp4;codecs=avc1.42E028',
        'video/mp4',
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm'
      ];
    const chosenMime =
      typeof MediaRecorder.isTypeSupported === 'function'
        ? mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || ''
        : '';
    const chunks: BlobPart[] = [];
    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream, {
        ...(chosenMime ? { mimeType: chosenMime } : {}),
        videoBitsPerSecond: 10_000_000
      });
    } catch {
      recorder = new MediaRecorder(stream);
    }

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const finishPromise = new Promise<Blob>((resolve) => {
      recorder.onstop = () => {
        const actualType = recorder.mimeType || chosenMime || 'video/mp4';
        resolve(new Blob(chunks, { type: actualType }));
      };
    });

    recorder.start(250);
    await Promise.all(
      playbackVideos.map(async (v) => {
        try {
          await v.play();
        } catch {
          v.muted = true;
          await v.play().catch(() => { });
        }
      })
    );

    type VideoWithRVFC = HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: (now: DOMHighResTimeStamp, meta: unknown) => void) => number;
      cancelVideoFrameCallback?: (handle: number) => void;
    };
    const primaryRvfcVid = primaryVid as VideoWithRVFC | null;
    const supportsRVFC = Boolean(
      primaryRvfcVid && typeof primaryRvfcVid.requestVideoFrameCallback === 'function'
    );

    const startTime = performance.now();
    let stopped = false;
    let rafId = 0;
    let rvfcId = 0;
    let lastPaintAt = performance.now();
    let lastPaintedPrimaryTime = -1;
    let lastProgressUiAt = 0;
    let lastReportedPct = 0;
    let lastMediaTime = primaryVid?.currentTime ?? 0;
    let lastMediaAdvanceAt = performance.now();
    let lastResumeAttemptAt = 0;

    const onPrimaryEnded = () => {
      finishRecording(false);
    };

    const finishRecording = (immediate = false) => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(rafId);
      if (rvfcId && primaryRvfcVid?.cancelVideoFrameCallback) {
        try {
          primaryRvfcVid.cancelVideoFrameCallback(rvfcId);
        } catch {
          // Ignore cancelVideoFrameCallback errors
        }
      }
      if (primaryVid) {
        primaryVid.removeEventListener('ended', onPrimaryEnded);
      }
      stopVideoExportRef.current = null;
      paintVideoFrame(ctx);

      const stopRecorderNow = () => {
        tailTimerId = null;
        if (recorder.state !== 'inactive') {
          try {
            recorder.requestData();
          } catch {
            // Ignore if requestData is unavailable in this browser
          }
          recorder.stop();
        }
      };

      if (immediate) {
        stopRecorderNow();
      } else {
        tailTimerId = window.setTimeout(stopRecorderNow, 110);
      }
    };

    stopVideoExportRef.current = () => finishRecording(true);

    if (primaryVid) {
      primaryVidForCleanup = primaryVid;
      onPrimaryEndedForCleanup = onPrimaryEnded;
      primaryVid.addEventListener('ended', onPrimaryEnded);
    }

    if (supportsRVFC && primaryRvfcVid?.requestVideoFrameCallback) {
      const onVideoFrame = () => {
        if (stopped) return;
        paintVideoFrame(ctx);
        lastPaintAt = performance.now();
        lastPaintedPrimaryTime = primaryRvfcVid.currentTime;
        rvfcId = primaryRvfcVid.requestVideoFrameCallback!(onVideoFrame);
      };
      rvfcId = primaryRvfcVid.requestVideoFrameCallback(onVideoFrame);
    }

    const tick = () => {
      if (stopped) return;
      const now = performance.now();
      const elapsed = (now - startTime) / 1000;

      if (primaryVid) {
        if (Math.abs(primaryVid.currentTime - lastMediaTime) > 0.001) {
          lastMediaTime = primaryVid.currentTime;
          lastMediaAdvanceAt = now;
        }
        if (
          knownDurationSec === null &&
          Number.isFinite(primaryVid.duration) &&
          primaryVid.duration > 0.1
        ) {
          knownDurationSec = Math.min(600, primaryVid.duration);
        }
      }

      const needsRepaint = supportsRVFC
        ? (playbackVideos.length > 1 && now - lastPaintAt >= 33) || now - lastPaintAt >= 120
        : (!primaryVid && now - lastPaintAt >= 33) ||
          (primaryVid !== null &&
            (primaryVid.currentTime !== lastPaintedPrimaryTime ||
              (playbackVideos.length > 1 && now - lastPaintAt >= 33)));

      if (needsRepaint) {
        paintVideoFrame(ctx);
        lastPaintAt = now;
        if (primaryVid) lastPaintedPrimaryTime = primaryVid.currentTime;
      }

      if (now - lastProgressUiAt >= 200) {
        lastProgressUiAt = now;
        const pct =
          primaryVid && knownDurationSec
            ? Math.min(99, Math.max(0, Math.round((primaryVid.currentTime / knownDurationSec) * 100)))
            : !primaryVid
              ? Math.min(99, Math.round((elapsed / 5) * 100))
              : Math.min(95, Math.round((1 - Math.exp(-elapsed / 15)) * 95));
        if (pct !== lastReportedPct) {
          lastReportedPct = pct;
          setVideoExportProgress(pct);
        }
      }

      if (primaryVid) {
        const atKnownEnd =
          knownDurationSec !== null &&
          ((primaryVid.currentTime >= knownDurationSec - 0.015 && primaryVid.paused) ||
            (primaryVid.currentTime >= knownDurationSec - 0.08 && now - lastMediaAdvanceAt > 450));
        if (primaryVid.ended || atKnownEnd) {
          finishRecording(false);
          return;
        }
        if (
          !primaryVid.ended &&
          primaryVid.paused &&
          elapsed > 0.35 &&
          now - lastMediaAdvanceAt > 350 &&
          now - lastResumeAttemptAt > 1000
        ) {
          lastResumeAttemptAt = now;
          primaryVid.play().catch(() => { });
        }
        const safetyMaxSec = knownDurationSec
          ? Math.min(600, Math.max(knownDurationSec * 1.5 + 8, knownDurationSec + 10))
          : 600;
        if (elapsed >= safetyMaxSec || (elapsed > 3 && now - lastMediaAdvanceAt > 8000)) {
          finishRecording(false);
          return;
        }
      } else if (elapsed >= 5) {
        finishRecording(false);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const blob = await finishPromise;
    if (!blob || blob.size === 0) {
      alert(
        'Could not capture video frames on this browser. Try tapping "⏹️ Save Clip Now" or updating iOS/Safari.'
      );
      return;
    }

    setVideoExportProgress(100);
    const actualMime = (blob.type || recorder.mimeType || chosenMime || 'video/mp4').split(';')[0];
    const ext = actualMime.includes('mp4') ? 'mp4' : 'webm';
    const fileName = `okcfrenchies-${baseSlug}-${ratio}-reel.${ext}`;
    const file = new File([blob], fileName, { type: actualMime });
    const url = URL.createObjectURL(blob);

    setReadyVideoExport((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return { file, url, fileName, ext };
    });

    if (
      preferShare &&
      typeof navigator.share === 'function' &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: 'OKC Frenchies Video'
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return;
        }
        // If iOS user-gesture activation expired during async recording (NotAllowedError),
        // readyVideoExport shows the 1-tap "Save to Camera Roll" banner synchronously on next tap.
      }
    } else if (!preferShare && typeof window !== 'undefined' && window.innerWidth >= 640) {
      const a = document.createElement('a');
      a.download = fileName;
      a.href = url;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  } finally {
    if (tailTimerId !== null) clearTimeout(tailTimerId);
    if (primaryVidForCleanup && onPrimaryEndedForCleanup) {
      primaryVidForCleanup.removeEventListener('ended', onPrimaryEndedForCleanup);
    }
    clonedAudioTracks.forEach((t) => {
      try {
        t.stop();
      } catch {
        // Ignore track stop errors
      }
    });
    stopVideoExportRef.current = null;
    mountedTempVideos.forEach((v) => v.remove());
    createdVideosToCleanup.forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
    liveOverlayVideos.forEach(({ el, prevLoop, prevMuted, prevRate, wasPaused }) => {
      el.loop = prevLoop;
      el.muted = prevMuted;
      el.playbackRate = prevRate;
      if (!wasPaused) {
        el.play().catch(() => { });
      } else {
        el.pause();
      }
    });
    if (stageVid) {
      stageVid.loop = prevStageLoop;
      stageVid.muted = prevStageMuted;
      stageVid.playbackRate = prevStageRate;
      if (wasStagePlaying) {
        stageVid.play().catch(() => { });
      } else {
        stageVid.pause();
      }
    }
    canvas.remove();
    setVideoExporting(false);
    setVideoExportProgress(0);
  }
};

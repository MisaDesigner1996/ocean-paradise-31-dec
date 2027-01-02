import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  buildCaptureUrl,
  DESIGN_OPTIONS,
  DesignOptionMeta,
  PRESENTATION_BRAND,
} from './optionsRegistry';

export interface ExportProgress {
  label: string;
  percent: number;
}

type ProgressCallback = (progress: ExportProgress) => void;

const CAPTURE_WIDTH = 1440;
const CAPTURE_BASE_HEIGHT = 900;
const MAX_CANVAS_HEIGHT = 14000;
const MAX_CANVAS_AREA = 18_000_000;

interface CaptureResult {
  dataUrl: string;
  width: number;
  height: number;
}

function triggerDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function nextFrame(win: Window): Promise<void> {
  return new Promise((resolve) => {
    win.requestAnimationFrame(() => win.requestAnimationFrame(() => resolve()));
  });
}

async function waitForFonts(doc: Document): Promise<void> {
  if (!('fonts' in doc) || !doc.fonts) return;
  await Promise.race([doc.fonts.ready.catch(() => {}), wait(5000)]);
}

async function waitForImages(doc: Document): Promise<void> {
  const imgs = Array.from(doc.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      img.loading = 'eager';
      img.decoding = 'sync';
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === 'function'
          ? Promise.race([img.decode().catch(() => {}), wait(2000)])
          : Promise.resolve();
      }
      if (img.complete) {
        return Promise.resolve();
      }
      return Promise.race([
        new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        }),
        wait(6000),
      ]);
    })
  );
}

function replaceVideosWithPosters(doc: Document): void {
  const videos = Array.from(doc.querySelectorAll('video'));
  for (const video of videos) {
    const poster = video.getAttribute('poster');
    if (poster) {
      const img = doc.createElement('img');
      img.src = poster;
      img.alt = video.getAttribute('aria-label') || '';
      img.className = video.className;
      img.style.cssText = video.style.cssText;
      img.style.visibility = 'visible';
      img.style.objectFit = 'cover';
      img.setAttribute('referrerpolicy', 'no-referrer');
      video.replaceWith(img);
    } else {
      video.remove();
    }
  }
}

function replaceCrossOriginIframes(doc: Document): void {
  const iframes = Array.from(doc.querySelectorAll('iframe'));
  for (const frame of iframes) {
    const title = frame.getAttribute('title') || '';
    const wrapper = frame.parentElement;
    const isTrustYou =
      title.toLowerCase().includes('trustyou') ||
      (frame.getAttribute('src') || '').toLowerCase().includes('trustyou');
    if (isTrustYou && wrapper) {
      const card = doc.createElement('div');
      card.style.cssText =
        'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#ffffff;color:#1f335c;font-family:"Plus Jakarta Sans",sans-serif;text-align:center;padding:8px;box-sizing:border-box;';
      const score = doc.createElement('div');
      score.textContent = '4.4';
      score.style.cssText =
        'font-size:28px;font-weight:700;line-height:1;color:#00afc0;letter-spacing:-0.02em;';
      const sub = doc.createElement('div');
      sub.textContent = 'TrustScore';
      sub.style.cssText =
        'font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:#1f335c;margin-top:6px;';
      const scale = doc.createElement('div');
      scale.textContent = 'out of 5';
      scale.style.cssText = 'font-size:9px;color:#596575;margin-top:2px;';
      card.appendChild(score);
      card.appendChild(sub);
      card.appendChild(scale);
      frame.replaceWith(card);
    } else {
      frame.remove();
    }
  }
}

function waitForRenderedApp(doc: Document): Promise<void> {
  return new Promise((resolve) => {
    const start = Date.now();
    const check = () => {
      const hero = doc.getElementById('opt4-hero');
      const root = doc.getElementById('root');
      if (hero || (root && root.children.length > 0 && root.scrollHeight > 400)) {
        resolve();
        return;
      }
      if (Date.now() - start > 10000) {
        resolve();
        return;
      }
      window.setTimeout(check, 80);
    };
    check();
  });
}

function shouldIncludeNode(node: HTMLElement): boolean {
  if (!node || typeof node.tagName !== 'string') return true;
  const tag = node.tagName.toUpperCase();
  if (tag === 'SCRIPT' || tag === 'IFRAME' || tag === 'VIDEO' || tag === 'NOSCRIPT') {
    return false;
  }
  if (node.dataset?.optionSwitcher !== undefined) return false;
  if (node.dataset?.floatingChrome !== undefined) return false;
  if (node.dataset?.videoControl !== undefined) return false;
  return true;
}

function computePixelRatio(height: number): number {
  const byHeight = MAX_CANVAS_HEIGHT / height;
  const byArea = Math.sqrt(MAX_CANVAS_AREA / (CAPTURE_WIDTH * height));
  return Math.max(0.5, Math.min(2, byHeight, byArea));
}

async function captureOptionPage(option: DesignOptionMeta): Promise<CaptureResult> {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.tabIndex = -1;
  iframe.style.cssText = [
    'position:fixed',
    'left:-12000px',
    'top:0',
    `width:${CAPTURE_WIDTH}px`,
    `height:${CAPTURE_BASE_HEIGHT}px`,
    'border:0',
    'opacity:0.01',
    'pointer-events:none',
    'background:#ffffff',
    'z-index:-1',
  ].join(';');

  const loaded = new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error(`Timed out loading ${option.label}.`));
    }, 15000);
    iframe.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    iframe.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error(`Unable to load ${option.label} for capture.`));
    };
  });

  iframe.src = buildCaptureUrl(option.id);
  document.body.appendChild(iframe);

  try {
    await loaded;
    const iframeDoc = iframe.contentDocument;
    const iframeWin = iframe.contentWindow;
    if (!iframeDoc || !iframeWin) {
      throw new Error(`Could not access ${option.label} capture stage.`);
    }

    iframeDoc.documentElement.classList.add('capture-mode');
    await waitForRenderedApp(iframeDoc);
    replaceVideosWithPosters(iframeDoc);
    replaceCrossOriginIframes(iframeDoc);
    await waitForFonts(iframeDoc);
    await waitForImages(iframeDoc);
    await nextFrame(iframeWin);
    await wait(140);

    const target = iframeDoc.getElementById('root') || iframeDoc.body;
    const fullHeight = Math.max(
      CAPTURE_BASE_HEIGHT,
      Math.ceil(target.scrollHeight),
      Math.ceil(iframeDoc.body.scrollHeight)
    );
    const pixelRatio = computePixelRatio(fullHeight);

    const baseOptions = {
      width: CAPTURE_WIDTH,
      height: fullHeight,
      pixelRatio,
      quality: 0.92,
      backgroundColor: '#ffffff',
      cacheBust: false,
      filter: shouldIncludeNode,
      style: {
        width: `${CAPTURE_WIDTH}px`,
        height: `${fullHeight}px`,
        overflow: 'visible',
        margin: '0',
      },
    };

    let dataUrl: string;
    try {
      dataUrl = await toJpeg(target, baseOptions);
    } catch {
      // Fallback cleanly when remote stylesheets block font embedding via CORS
      dataUrl = await toJpeg(target, {
        ...baseOptions,
        skipFonts: true,
      });
    }

    return { dataUrl, width: CAPTURE_WIDTH, height: fullHeight };
  } finally {
    iframe.remove();
  }
}

async function loadImageAsDataUrl(src: string): Promise<{ dataUrl: string; w: number; h: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          w: img.naturalWidth,
          h: img.naturalHeight,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function addFullPageProof(pdf: jsPDF, capture: CaptureResult, firstPage: boolean): void {
  const pageWidth = CAPTURE_WIDTH;
  const pageHeight = Math.round((capture.height / capture.width) * pageWidth);
  if (firstPage) {
    // First page dimensions are already configured when creating jsPDF
    pdf.addImage(capture.dataUrl, 'JPEG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
  } else {
    pdf.addPage([pageWidth, pageHeight], pageHeight >= pageWidth ? 'portrait' : 'landscape');
    pdf.addImage(capture.dataUrl, 'JPEG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
  }
}

export async function exportOptionJpg(
  option: DesignOptionMeta,
  onProgress?: ProgressCallback
): Promise<void> {
  onProgress?.({ label: `Capturing ${option.label}…`, percent: 35 });
  const capture = await captureOptionPage(option);
  onProgress?.({ label: `Downloading ${option.label} JPG…`, percent: 90 });
  triggerDownload(capture.dataUrl, `${option.filenameSlug}.jpg`);
  onProgress?.({ label: 'Done', percent: 100 });
}

export async function exportOptionPdf(
  option: DesignOptionMeta,
  onProgress?: ProgressCallback
): Promise<void> {
  onProgress?.({ label: `Capturing ${option.label}…`, percent: 35 });
  const capture = await captureOptionPage(option);
  onProgress?.({ label: `Building ${option.label} PDF…`, percent: 80 });
  const pageWidth = CAPTURE_WIDTH;
  const pageHeight = Math.round((capture.height / capture.width) * pageWidth);
  const pdf = new jsPDF({
    orientation: pageHeight >= pageWidth ? 'portrait' : 'landscape',
    unit: 'pt',
    format: [pageWidth, pageHeight],
    compress: true,
  });
  addFullPageProof(pdf, capture, true);
  pdf.save(`${option.filenameSlug}.pdf`);
  onProgress?.({ label: 'Done', percent: 100 });
}

export async function exportAllJpgs(
  options: DesignOptionMeta[] = DESIGN_OPTIONS,
  onProgress?: ProgressCallback
): Promise<void> {
  for (let i = 0; i < options.length; i += 1) {
    const opt = options[i];
    const pctBase = Math.round((i / options.length) * 100);
    onProgress?.({
      label: `Exporting ${opt.label} JPG (${i + 1} of ${options.length})…`,
      percent: Math.min(95, pctBase + 15),
    });
    const capture = await captureOptionPage(opt);
    triggerDownload(capture.dataUrl, `${opt.filenameSlug}.jpg`);
    if (i < options.length - 1) {
      await wait(450);
    }
  }
  onProgress?.({ label: 'Done', percent: 100 });
}

export async function exportAllPdfDeck(
  options: DesignOptionMeta[] = DESIGN_OPTIONS,
  onProgress?: ProgressCallback
): Promise<void> {
  const captures: { option: DesignOptionMeta; capture: CaptureResult }[] = [];

  for (let i = 0; i < options.length; i += 1) {
    const opt = options[i];
    const pct = Math.round(((i + 0.3) / (options.length + 0.6)) * 100);
    onProgress?.({
      label: `Capturing ${opt.label} (${i + 1} of ${options.length})…`,
      percent: pct,
    });
    const capture = await captureOptionPage(opt);
    captures.push({ option: opt, capture });
  }

  onProgress?.({ label: 'Assembling combined PDF deck…', percent: 90 });

  const coverW = 1440;
  const coverH = 900;
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [coverW, coverH],
    compress: true,
  });

  // Soft warm neutral cover index page
  pdf.setFillColor(246, 244, 239);
  pdf.rect(0, 0, coverW, coverH, 'F');

  // Brand logo centered at top
  const logo = await loadImageAsDataUrl(PRESENTATION_BRAND.logoSrc);
  if (logo) {
    const targetH = 68;
    const targetW = (logo.w / logo.h) * targetH;
    pdf.addImage(
      logo.dataUrl,
      'PNG',
      (coverW - targetW) / 2,
      78,
      targetW,
      targetH
    );
  }

  // Cover title
  pdf.setTextColor(29, 35, 42);
  pdf.setFont('times', 'normal');
  pdf.setFontSize(46);
  pdf.text(PRESENTATION_BRAND.title, coverW / 2, 206, { align: 'center' });

  // Subtle subtitle
  pdf.setTextColor(100, 97, 90);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(13);
  const dateLabel = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  pdf.text(
    `${PRESENTATION_BRAND.name}  ·  ${PRESENTATION_BRAND.location}  ·  ${dateLabel}`,
    coverW / 2,
    238,
    { align: 'center' }
  );

  // Thin hairline divider
  pdf.setDrawColor(221, 216, 206);
  pdf.setLineWidth(1);
  pdf.line(120, 272, coverW - 120, 272);

  // 2-column visual index of captured options
  const cols = Math.min(2, Math.max(1, captures.length));
  const marginX = 120;
  const gapX = 56;
  const cardW = (coverW - marginX * 2 - gapX * (cols - 1)) / cols;
  const thumbH = Math.round(cardW * 0.625); // 16:10 hero crop preview
  const startY = 318;

  for (let i = 0; i < captures.length; i += 1) {
    const { option, capture } = captures[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = marginX + col * (cardW + gapX);
    const y = startY + row * (thumbH + 120);

    // Draw cropped top-of-page preview thumbnail cleanly on a canvas
    const cropCanvas = document.createElement('canvas');
    const cropW = 960;
    const cropH = 600;
    cropCanvas.width = cropW;
    cropCanvas.height = cropH;
    const ctx = cropCanvas.getContext('2d');
    if (ctx) {
      const sourceImg = new Image();
      await new Promise<void>((resolve) => {
        sourceImg.onload = () => resolve();
        sourceImg.onerror = () => resolve();
        sourceImg.src = capture.dataUrl;
      });
      if (sourceImg.naturalWidth > 0) {
        const srcCropH = Math.min(
          sourceImg.naturalHeight,
          Math.round(sourceImg.naturalWidth * (cropH / cropW))
        );
        ctx.drawImage(sourceImg, 0, 0, sourceImg.naturalWidth, srcCropH, 0, 0, cropW, cropH);
        const thumbData = cropCanvas.toDataURL('image/jpeg', 0.9);
        pdf.setDrawColor(214, 209, 198);
        pdf.setLineWidth(1);
        pdf.addImage(thumbData, 'JPEG', x, y, cardW, thumbH, undefined, 'FAST');
        pdf.rect(x, y, cardW, thumbH);
      }
    }

    // Hairline + clean single-line option index row
    const lineY = y + thumbH + 22;
    pdf.setDrawColor(221, 216, 206);
    pdf.line(x, lineY, x + cardW, lineY);

    pdf.setTextColor(100, 97, 90);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    pdf.text(`${option.number}  ·  ${option.label}`, x, lineY + 26);

    pdf.setTextColor(29, 35, 42);
    pdf.setFont('times', 'normal');
    pdf.setFontSize(18);
    pdf.text(option.title, x + 104, lineY + 26);

    pdf.setTextColor(100, 97, 90);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    pdf.text(`Page ${i + 2}`, x + cardW, lineY + 26, { align: 'right' });
  }

  // Append each option as its own proportional single-page proof
  for (const { capture } of captures) {
    addFullPageProof(pdf, capture, false);
  }

  pdf.save(PRESENTATION_BRAND.allPdfFilename);
  onProgress?.({ label: 'Done', percent: 100 });
}

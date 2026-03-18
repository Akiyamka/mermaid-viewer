const STORAGE_KEY = 'mermaid-viewer-editor-width';
const MIN_WIDTH = 200;
const MAX_WIDTH_RATIO = 0.8;

export function initResize(
  handle: HTMLElement,
  panel: HTMLElement,
): void {
  // Restore saved width
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const width = clamp(parseInt(saved, 10));
    document.documentElement.style.setProperty('--editor-width', `${width}px`);
  }

  let dragging = false;

  handle.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    handle.classList.add('active');
    handle.setPointerCapture(e.pointerId);
    // Disable transitions while dragging
    panel.style.transition = 'none';
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const width = clamp(e.clientX);
    document.documentElement.style.setProperty('--editor-width', `${width}px`);
  });

  handle.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('active');
    handle.releasePointerCapture(e.pointerId);
    panel.style.transition = '';
    // Save
    const width = clamp(e.clientX);
    localStorage.setItem(STORAGE_KEY, String(width));
  });
}

function clamp(width: number): number {
  const maxWidth = window.innerWidth * MAX_WIDTH_RATIO;
  return Math.max(MIN_WIDTH, Math.min(width, maxWidth));
}

import createPanzoom, { type PanZoom } from 'panzoom';

let instance: PanZoom | null = null;
let currentElement: HTMLElement | null = null;

export function initPanzoom(element: HTMLElement): void {
  dispose();
  currentElement = element;

  instance = createPanzoom(element, {
    maxZoom: 10,
    minZoom: 0.1,
    smoothScroll: false,
    zoomDoubleClickSpeed: 1, // disable built-in double-click zoom (we use it to reset)
  });

  element.addEventListener('dblclick', resetTransform);
}

function resetTransform(): void {
  if (!instance || !currentElement) return;
  const svg = currentElement.querySelector('svg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  const scale = instance.getTransform().scale;
  const naturalWidth = rect.width / scale;
  const naturalHeight = rect.height / scale;
  const x = (window.innerWidth - naturalWidth) / 2;
  const y = (window.innerHeight - naturalHeight) / 2;
  instance.zoomAbs(0, 0, 1);
  instance.moveTo(x, y);
}

export function dispose(): void {
  if (currentElement) {
    currentElement.removeEventListener('dblclick', resetTransform);
  }
  if (instance) {
    instance.dispose();
    instance = null;
  }
  currentElement = null;
}

import './style.css';
import { createEditor } from './editor';
import { renderDiagram } from './renderer';
import { initPanzoom } from './panzoom';
import { initResize } from './resize';
import { initPwa } from './pwa';

const diagram = document.getElementById('diagram')!;
const editorPanel = document.getElementById('editor-panel')!;
const editorContainer = document.getElementById('editor')!;
const toggle = document.getElementById('toggle')!;
const resizeHandle = document.getElementById('resize-handle')!;

// Panzoom wrapper — mermaid replaces innerHTML, so we need a stable wrapper
const panzoomWrapper = document.createElement('div');
diagram.appendChild(panzoomWrapper);

function handleChange(code: string): void {
  const ok = renderDiagram(code, panzoomWrapper);
  if (ok) {
    centerDiagram();
    initPanzoom(panzoomWrapper);
  }
}

function centerDiagram(): void {
  const svg = panzoomWrapper.querySelector('svg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  const x = (window.innerWidth - rect.width) / 2;
  const y = (window.innerHeight - rect.height) / 2;
  panzoomWrapper.style.transform = `translate(${x}px, ${y}px)`;
}

// Editor
createEditor(editorContainer, (code) => {
  handleChange(code);
});

// Toggle
toggle.addEventListener('click', () => {
  editorPanel.classList.toggle('collapsed');
});

// Keyboard shortcut: Ctrl+E to toggle editor
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
    e.preventDefault();
    editorPanel.classList.toggle('collapsed');
  }
});

// Resize
initResize(resizeHandle, editorPanel);

// PWA
initPwa();

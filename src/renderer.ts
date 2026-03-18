import { renderMermaidSVG } from 'beautiful-mermaid';

export function renderDiagram(
  code: string,
  container: HTMLElement,
): boolean {
  try {
    const svg = renderMermaidSVG(code);
    container.innerHTML = svg;
    return true;
  } catch (err) {
    container.innerHTML = `<div class="render-error">${
      err instanceof Error ? err.message : 'Invalid mermaid syntax'
    }</div>`;
    return false;
  }
}

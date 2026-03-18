import { EditorView, keymap, lineNumbers } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { syntaxHighlighting, bracketMatching, HighlightStyle } from '@codemirror/language';
import { mermaid, pieTags } from 'codemirror-lang-mermaid';
import { dracula } from 'thememirror';

const DEFAULT_CONTENT = `flowchart TD
    A[Open Mermaid Viewer] --> B{Have diagram code?}
    B -- Yes --> C[Paste into editor]
    B -- No --> D[Write new diagram]
    C --> E[View rendered diagram]
    D --> E
    E --> F[Zoom & pan to explore]
    F --> G[Resize editor as needed]
`;

const myHighlightStyle = HighlightStyle.define([
  { tag: pieTags.diagramName, color: '#9650c8' },
  { tag: pieTags.lineComment, color: '#ce9178' },
  { tag: pieTags.number, color: 'green' },
  { tag: pieTags.showData, color: 'blue' },
  { tag: pieTags.string, color: 'magenta' },
  { tag: pieTags.title, color: '#569cd6' },
  { tag: pieTags.titleText, color: 'red' },
]);


export function createEditor(
  parent: HTMLElement,
  onChange: (code: string) => void,
): EditorView {
  let debounceTimer: ReturnType<typeof setTimeout>;

  const listener = EditorView.updateListener.of((update) => {
    if (update.docChanged) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        onChange(update.state.doc.toString());
      }, 300);
    }
  });

  const state = EditorState.create({
    doc: DEFAULT_CONTENT,
    extensions: [
      lineNumbers(),
      bracketMatching(),
      mermaid(),
      syntaxHighlighting(myHighlightStyle),
      dracula,
      listener,
      EditorView.lineWrapping,
      keymap.of([]),
    ],
  });

  const view = new EditorView({ state, parent });

  // Trigger initial render
  setTimeout(() => onChange(DEFAULT_CONTENT), 0);

  return view;
}

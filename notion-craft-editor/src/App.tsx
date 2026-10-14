import { useCallback, useEffect, useState } from 'react';
import { createBlock, flatten, type Block } from './lib/blocks.ts';
import { useBlockHistory } from './hooks/useBlockHistory.ts';
import { BlockRow } from './components/BlockRow.tsx';
import { Toolbar } from './components/Toolbar.tsx';
import { Header } from './components/Chrome.tsx';
import Showcase from './Showcase.tsx';

const SEED: Block[] = [
  { ...createBlock('heading', 'Weekly review'), children: [] },
  {
    ...createBlock('toggle', 'Shipped this week'),
    children: [
      { ...createBlock('bulleted', 'Search reindex cut p95 from 900ms to 180ms'), children: [] },
      { ...createBlock('bulleted', 'Guardrails: PII redaction before context reaches the model'), children: [] },
      {
        ...createBlock('bulleted', 'Open questions'),
        children: [
          { ...createBlock('text', 'Snapshot history or CRDT patches for multi-user editing?'), children: [] },
          { ...createBlock('text', 'Who owns the migration window?'), children: [] },
        ],
      },
    ],
  },
  {
    ...createBlock('toggle', 'Blocked'),
    children: [{ ...createBlock('text', 'Waiting on the index capacity review. No owner yet.'), children: [] }],
  },
];

function useRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/');
  const sync = useCallback(() => setRoute(window.location.hash.slice(1) || '/'), []);

  useEffect(() => {
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [sync]);

  return route;
}

function Editor() {
  const { blocks, dispatch, undo, redo, canUndo, canRedo } = useBlockHistory(SEED);
  const visible = flatten(blocks).length;

  return (
    <main className="workspace">
      <Header current="editor" />
      <Toolbar
        dispatch={dispatch}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        visible={visible}
      />
      <section className="editor" aria-label="Block editor">
        {blocks.map((block, index) => (
          <BlockRow
            key={block.id}
            block={block}
            index={index}
            dispatch={dispatch}
            onDropBlock={(draggedId, target) => dispatch({ type: 'MOVE', id: draggedId, index: target })}
          />
        ))}
      </section>
      <p className="workspace__hint">
        <kbd>Tab</kbd> nests a block. Drag the gutter to reorder. Every action is undoable. The diagnosis for
        10k-block pages lives in <code>src/perf.md</code>.
      </p>
    </main>
  );
}

export default function App() {
  return useRoute() === '/app' ? <Editor /> : <Showcase />;
}
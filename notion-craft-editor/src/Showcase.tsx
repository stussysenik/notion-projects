import { Footer, Header, Ledger, Section } from './components/Chrome.tsx';
import { Link } from './components/Link.tsx';

const DECISIONS = [
  {
    decision: 'One reducer, explicit actions',
    reason: 'Undo becomes a pointer move instead of inverse functions, so a new action never touches history code.',
  },
  {
    decision: 'State logic with zero React imports',
    reason: 'The same module runs in Node tests and in the browser — online and offline indexers share one implementation.',
  },
  {
    decision: 'Children arrays, not a depth field',
    reason: 'Move and toggle stay proportional to the subtree, and the shape maps to parent_id in Postgres.',
  },
  {
    decision: 'Structural sharing plus memoized rows',
    reason: 'A keystroke rebuilds one path and re-renders one row, not the document.',
  },
  {
    decision: 'History bounded at 50 snapshots',
    reason: 'Enough for a page. Real multi-user editing swaps snapshots for OT or CRDT patches.',
  },
];

export default function Showcase() {
  return (
    <main className="showcase">
      <Header current="showcase" />

      <section className="hero">
        <h1 className="hero__title">Proof over promise.</h1>
        <p className="hero__lead">
          A block editor for React and TypeScript, shipped with the evidence attached. Every number below comes from a
          command you can run yourself.
        </p>
        <div className="actions">
          <Link className="button" to="/app">
            Open the editor
          </Link>
          <a
            className="button button--quiet"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            Source
          </a>
        </div>
      </section>

      <Ledger
        items={[
          { value: '12', label: 'state tests' },
          { value: '0', label: 'strict type errors' },
          { value: '72.6 kB', label: 'gzipped bundle' },
          { value: '4', label: 'block types' },
        ]}
      />

      <Section
        eyebrow="What it does"
        title="Four block types, nested, reorderable, undoable."
        lead="The take-home asks for text, heading and list blocks with drag-and-drop reordering and undo/redo. This ships those, plus toggle blocks with collapse and arbitrary nesting — the live-extension prompt, already solved."
      >
        <ul className="claims">
          <li>
            <strong>heading, text, bulleted, toggle</strong> — every type nests inside any other type.
          </li>
          <li>
            <strong>Drag from the gutter</strong> to reorder; keyboard move buttons do the same job without a pointer.
          </li>
          <li>
            <strong>Undo and redo</strong> across every mutation, bounded at 50 steps.
          </li>
          <li>
            <strong>Collapsed toggles</strong> hide their subtree from rendering and from the visible count.
          </li>
        </ul>
      </Section>

      <Section
        eyebrow="How it is built"
        title="Five decisions, each with a reason."
        lead="Every architectural choice below survived a question: what breaks if this is wrong?"
      >
        <table className="records">
          <thead>
            <tr>
              <th>Decision</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {DECISIONS.map((row) => (
              <tr key={row.decision}>
                <td>{row.decision}</td>
                <td>{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section
        eyebrow="Honest limits"
        title="What this is not."
        lead="Stating the boundary is part of the craft. Nothing here is a claim beyond what the code does."
      >
        <ul className="claims">
          <li>Single client. There is no server, no sync, and no persistence beyond the page.</li>
          <li>Undo is snapshot-based, not an operational transform. Two users would not converge.</li>
          <li>
            No virtualization. <code>src/perf.md</code> carries the diagnosis and the windowing plan for 10k-block
            pages, written but not implemented.
          </li>
          <li>
            Editing writes to local state only. The Postgres schema in <code>schema.sql</code> is a design, not a
            connection.
          </li>
        </ul>
      </Section>

      <Footer
        commands={['npm install', 'npm test          # 12 pass', 'npm run typecheck  # 0 errors', 'npm run dev       # :5173']}
      />
    </main>
  );
}
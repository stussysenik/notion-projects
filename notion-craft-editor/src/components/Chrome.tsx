import type { ReactNode } from 'react';
import { Link } from './Link.tsx';

export function Header({ current }: { current: 'showcase' | 'editor' }) {
  return (
    <div className="hero__mark">
      <Link className="wordmark" to="/">
        bench.
      </Link>
      <nav className="showcase__nav">
        <Link to="/" aria-current={current === 'showcase' ? 'page' : undefined}>
          Showcase
        </Link>
        <Link to="/app" aria-current={current === 'editor' ? 'page' : undefined}>
          Editor
        </Link>
      </nav>
    </div>
  );
}

export function Ledger({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="ledger">
      {items.map((item) => (
        <div className="ledger__item" key={item.label}>
          <span className="ledger__value">{item.value}</span>
          <span className="ledger__label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Footer({ commands }: { commands: string[] }) {
  return (
    <footer className="app-footer">
      <span>
        <Link className="wordmark" to="/">
          bench.
        </Link>
      </span>
      <pre className="command">{commands.join('\n')}</pre>
    </footer>
  );
}

export function Section({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="section">
      <p className="section__eyebrow">{eyebrow}</p>
      <h2 className="section__title">{title}</h2>
      {lead && <p className="section__lead">{lead}</p>}
      {children}
    </section>
  );
}
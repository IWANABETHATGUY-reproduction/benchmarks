import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component835 } from '../c8/c835';
import { Component836 } from '../c8/c836';
import { Component837 } from '../c8/c837';

interface Item278<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode278 { Compact, Expanded, Hidden }

export interface Component278Props extends BaseProps {
  label?: string;
  initialMode?: Mode278;
  children?: ReactNode;
}

function computeItems278(seed: number, size: number): Item278[] {
  const items: Item278[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 12) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component278({ id, depth, className, onSelect, label = 'Component 278', initialMode = Mode278.Compact }: Component278Props) {
  const [mode, setMode] = useState<Mode278>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems278(12, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode278.Compact ? Mode278.Expanded : Mode278.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode278.Hidden) return null;

  return (
    <section className={classNames('component-278', className, mode === Mode278.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode278.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component835 id={id + '-835'} depth={depth + 1} onSelect={onSelect} />
        <Component836 id={id + '-836'} depth={depth + 1} onSelect={onSelect} />
        <Component837 id={id + '-837'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

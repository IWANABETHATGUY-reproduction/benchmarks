import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component454 } from '../c4/c454';
import { Component455 } from '../c4/c455';
import { Component456 } from '../c4/c456';

interface Item151<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode151 { Compact, Expanded, Hidden }

export interface Component151Props extends BaseProps {
  label?: string;
  initialMode?: Mode151;
  children?: ReactNode;
}

function computeItems151(seed: number, size: number): Item151[] {
  const items: Item151[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 892) % 997 });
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

export function Component151({ id, depth, className, onSelect, label = 'Component 151', initialMode = Mode151.Compact }: Component151Props) {
  const [mode, setMode] = useState<Mode151>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems151(892, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode151.Compact ? Mode151.Expanded : Mode151.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode151.Hidden) return null;

  return (
    <section className={classNames('component-151', className, mode === Mode151.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode151.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component454 id={id + '-454'} depth={depth + 1} onSelect={onSelect} />
        <Component455 id={id + '-455'} depth={depth + 1} onSelect={onSelect} />
        <Component456 id={id + '-456'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

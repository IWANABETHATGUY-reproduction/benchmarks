import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2821 } from '../c28/c2821';
import { Component2822 } from '../c28/c2822';
import { Component2823 } from '../c28/c2823';

interface Item940<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode940 { Compact, Expanded, Hidden }

export interface Component940Props extends BaseProps {
  label?: string;
  initialMode?: Mode940;
  children?: ReactNode;
}

function computeItems940(seed: number, size: number): Item940[] {
  const items: Item940[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 800) % 997 });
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

export function Component940({ id, depth, className, onSelect, label = 'Component 940', initialMode = Mode940.Compact }: Component940Props) {
  const [mode, setMode] = useState<Mode940>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems940(800, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode940.Compact ? Mode940.Expanded : Mode940.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode940.Hidden) return null;

  return (
    <section className={classNames('component-940', className, mode === Mode940.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode940.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2821 id={id + '-2821'} depth={depth + 1} onSelect={onSelect} />
        <Component2822 id={id + '-2822'} depth={depth + 1} onSelect={onSelect} />
        <Component2823 id={id + '-2823'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

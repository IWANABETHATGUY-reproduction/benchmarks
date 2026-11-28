import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3379 } from '../c33/c3379';
import { Component3380 } from '../c33/c3380';
import { Component3381 } from '../c33/c3381';

interface Item1126<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1126 { Compact, Expanded, Hidden }

export interface Component1126Props extends BaseProps {
  label?: string;
  initialMode?: Mode1126;
  children?: ReactNode;
}

function computeItems1126(seed: number, size: number): Item1126[] {
  const items: Item1126[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 24) % 997 });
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

export function Component1126({ id, depth, className, onSelect, label = 'Component 1126', initialMode = Mode1126.Compact }: Component1126Props) {
  const [mode, setMode] = useState<Mode1126>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1126(24, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1126.Compact ? Mode1126.Expanded : Mode1126.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1126.Hidden) return null;

  return (
    <section className={classNames('component-1126', className, mode === Mode1126.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1126.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3379 id={id + '-3379'} depth={depth + 1} onSelect={onSelect} />
        <Component3380 id={id + '-3380'} depth={depth + 1} onSelect={onSelect} />
        <Component3381 id={id + '-3381'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

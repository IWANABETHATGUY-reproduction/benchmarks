import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3334 } from '../c33/c3334';
import { Component3335 } from '../c33/c3335';
import { Component3336 } from '../c33/c3336';

interface Item1111<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1111 { Compact, Expanded, Hidden }

export interface Component1111Props extends BaseProps {
  label?: string;
  initialMode?: Mode1111;
  children?: ReactNode;
}

function computeItems1111(seed: number, size: number): Item1111[] {
  const items: Item1111[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 379) % 997 });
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

export function Component1111({ id, depth, className, onSelect, label = 'Component 1111', initialMode = Mode1111.Compact }: Component1111Props) {
  const [mode, setMode] = useState<Mode1111>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1111(379, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1111.Compact ? Mode1111.Expanded : Mode1111.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1111.Hidden) return null;

  return (
    <section className={classNames('component-1111', className, mode === Mode1111.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1111.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3334 id={id + '-3334'} depth={depth + 1} onSelect={onSelect} />
        <Component3335 id={id + '-3335'} depth={depth + 1} onSelect={onSelect} />
        <Component3336 id={id + '-3336'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

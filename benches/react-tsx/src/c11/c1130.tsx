import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3391 } from '../c33/c3391';
import { Component3392 } from '../c33/c3392';
import { Component3393 } from '../c33/c3393';

interface Item1130<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1130 { Compact, Expanded, Hidden }

export interface Component1130Props extends BaseProps {
  label?: string;
  initialMode?: Mode1130;
  children?: ReactNode;
}

function computeItems1130(seed: number, size: number): Item1130[] {
  const items: Item1130[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 513) % 997 });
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

export function Component1130({ id, depth, className, onSelect, label = 'Component 1130', initialMode = Mode1130.Compact }: Component1130Props) {
  const [mode, setMode] = useState<Mode1130>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1130(513, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1130.Compact ? Mode1130.Expanded : Mode1130.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1130.Hidden) return null;

  return (
    <section className={classNames('component-1130', className, mode === Mode1130.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1130.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3391 id={id + '-3391'} depth={depth + 1} onSelect={onSelect} />
        <Component3392 id={id + '-3392'} depth={depth + 1} onSelect={onSelect} />
        <Component3393 id={id + '-3393'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

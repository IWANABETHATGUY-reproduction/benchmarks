import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3367 } from '../c33/c3367';
import { Component3368 } from '../c33/c3368';
import { Component3369 } from '../c33/c3369';

interface Item1122<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1122 { Compact, Expanded, Hidden }

export interface Component1122Props extends BaseProps {
  label?: string;
  initialMode?: Mode1122;
  children?: ReactNode;
}

function computeItems1122(seed: number, size: number): Item1122[] {
  const items: Item1122[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 122) % 997 });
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

export function Component1122({ id, depth, className, onSelect, label = 'Component 1122', initialMode = Mode1122.Compact }: Component1122Props) {
  const [mode, setMode] = useState<Mode1122>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1122(122, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1122.Compact ? Mode1122.Expanded : Mode1122.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1122.Hidden) return null;

  return (
    <section className={classNames('component-1122', className, mode === Mode1122.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1122.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3367 id={id + '-3367'} depth={depth + 1} onSelect={onSelect} />
        <Component3368 id={id + '-3368'} depth={depth + 1} onSelect={onSelect} />
        <Component3369 id={id + '-3369'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

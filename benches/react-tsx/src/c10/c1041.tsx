import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3124 } from '../c31/c3124';
import { Component3125 } from '../c31/c3125';
import { Component3126 } from '../c31/c3126';

interface Item1041<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1041 { Compact, Expanded, Hidden }

export interface Component1041Props extends BaseProps {
  label?: string;
  initialMode?: Mode1041;
  children?: ReactNode;
}

function computeItems1041(seed: number, size: number): Item1041[] {
  const items: Item1041[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 817) % 997 });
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

export function Component1041({ id, depth, className, onSelect, label = 'Component 1041', initialMode = Mode1041.Compact }: Component1041Props) {
  const [mode, setMode] = useState<Mode1041>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1041(817, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1041.Compact ? Mode1041.Expanded : Mode1041.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1041.Hidden) return null;

  return (
    <section className={classNames('component-1041', className, mode === Mode1041.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1041.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3124 id={id + '-3124'} depth={depth + 1} onSelect={onSelect} />
        <Component3125 id={id + '-3125'} depth={depth + 1} onSelect={onSelect} />
        <Component3126 id={id + '-3126'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

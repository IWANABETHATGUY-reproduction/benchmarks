import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3298 } from '../c32/c3298';
import { Component3299 } from '../c32/c3299';
import { Component3300 } from '../c33/c3300';

interface Item1099<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1099 { Compact, Expanded, Hidden }

export interface Component1099Props extends BaseProps {
  label?: string;
  initialMode?: Mode1099;
  children?: ReactNode;
}

function computeItems1099(seed: number, size: number): Item1099[] {
  const items: Item1099[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 925) % 997 });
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

export function Component1099({ id, depth, className, onSelect, label = 'Component 1099', initialMode = Mode1099.Compact }: Component1099Props) {
  const [mode, setMode] = useState<Mode1099>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1099(925, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1099.Compact ? Mode1099.Expanded : Mode1099.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1099.Hidden) return null;

  return (
    <section className={classNames('component-1099', className, mode === Mode1099.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1099.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3298 id={id + '-3298'} depth={depth + 1} onSelect={onSelect} />
        <Component3299 id={id + '-3299'} depth={depth + 1} onSelect={onSelect} />
        <Component3300 id={id + '-3300'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

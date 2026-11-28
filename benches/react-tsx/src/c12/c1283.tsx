import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3850 } from '../c38/c3850';
import { Component3851 } from '../c38/c3851';
import { Component3852 } from '../c38/c3852';

interface Item1283<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1283 { Compact, Expanded, Hidden }

export interface Component1283Props extends BaseProps {
  label?: string;
  initialMode?: Mode1283;
  children?: ReactNode;
}

function computeItems1283(seed: number, size: number): Item1283[] {
  const items: Item1283[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 497) % 997 });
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

export function Component1283({ id, depth, className, onSelect, label = 'Component 1283', initialMode = Mode1283.Compact }: Component1283Props) {
  const [mode, setMode] = useState<Mode1283>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1283(497, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1283.Compact ? Mode1283.Expanded : Mode1283.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1283.Hidden) return null;

  return (
    <section className={classNames('component-1283', className, mode === Mode1283.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1283.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3850 id={id + '-3850'} depth={depth + 1} onSelect={onSelect} />
        <Component3851 id={id + '-3851'} depth={depth + 1} onSelect={onSelect} />
        <Component3852 id={id + '-3852'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

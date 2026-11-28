import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3877 } from '../c38/c3877';
import { Component3878 } from '../c38/c3878';
import { Component3879 } from '../c38/c3879';

interface Item1292<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1292 { Compact, Expanded, Hidden }

export interface Component1292Props extends BaseProps {
  label?: string;
  initialMode?: Mode1292;
  children?: ReactNode;
}

function computeItems1292(seed: number, size: number): Item1292[] {
  const items: Item1292[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 385) % 997 });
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

export function Component1292({ id, depth, className, onSelect, label = 'Component 1292', initialMode = Mode1292.Compact }: Component1292Props) {
  const [mode, setMode] = useState<Mode1292>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1292(385, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1292.Compact ? Mode1292.Expanded : Mode1292.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1292.Hidden) return null;

  return (
    <section className={classNames('component-1292', className, mode === Mode1292.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1292.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3877 id={id + '-3877'} depth={depth + 1} onSelect={onSelect} />
        <Component3878 id={id + '-3878'} depth={depth + 1} onSelect={onSelect} />
        <Component3879 id={id + '-3879'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

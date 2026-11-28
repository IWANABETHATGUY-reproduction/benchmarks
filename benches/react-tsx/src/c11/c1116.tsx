import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3349 } from '../c33/c3349';
import { Component3350 } from '../c33/c3350';
import { Component3351 } from '../c33/c3351';

interface Item1116<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1116 { Compact, Expanded, Hidden }

export interface Component1116Props extends BaseProps {
  label?: string;
  initialMode?: Mode1116;
  children?: ReactNode;
}

function computeItems1116(seed: number, size: number): Item1116[] {
  const items: Item1116[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 631) % 997 });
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

export function Component1116({ id, depth, className, onSelect, label = 'Component 1116', initialMode = Mode1116.Compact }: Component1116Props) {
  const [mode, setMode] = useState<Mode1116>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1116(631, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1116.Compact ? Mode1116.Expanded : Mode1116.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1116.Hidden) return null;

  return (
    <section className={classNames('component-1116', className, mode === Mode1116.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1116.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3349 id={id + '-3349'} depth={depth + 1} onSelect={onSelect} />
        <Component3350 id={id + '-3350'} depth={depth + 1} onSelect={onSelect} />
        <Component3351 id={id + '-3351'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3961 } from '../c39/c3961';
import { Component3962 } from '../c39/c3962';
import { Component3963 } from '../c39/c3963';

interface Item1320<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1320 { Compact, Expanded, Hidden }

export interface Component1320Props extends BaseProps {
  label?: string;
  initialMode?: Mode1320;
  children?: ReactNode;
}

function computeItems1320(seed: number, size: number): Item1320[] {
  const items: Item1320[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1320({ id, depth, className, onSelect, label = 'Component 1320', initialMode = Mode1320.Compact }: Component1320Props) {
  const [mode, setMode] = useState<Mode1320>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1320(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1320.Compact ? Mode1320.Expanded : Mode1320.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1320.Hidden) return null;

  return (
    <section className={classNames('component-1320', className, mode === Mode1320.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1320.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3961 id={id + '-3961'} depth={depth + 1} onSelect={onSelect} />
        <Component3962 id={id + '-3962'} depth={depth + 1} onSelect={onSelect} />
        <Component3963 id={id + '-3963'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

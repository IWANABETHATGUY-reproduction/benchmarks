import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3190 } from '../c31/c3190';
import { Component3191 } from '../c31/c3191';
import { Component3192 } from '../c31/c3192';

interface Item1063<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1063 { Compact, Expanded, Hidden }

export interface Component1063Props extends BaseProps {
  label?: string;
  initialMode?: Mode1063;
  children?: ReactNode;
}

function computeItems1063(seed: number, size: number): Item1063[] {
  const items: Item1063[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 737) % 997 });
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

export function Component1063({ id, depth, className, onSelect, label = 'Component 1063', initialMode = Mode1063.Compact }: Component1063Props) {
  const [mode, setMode] = useState<Mode1063>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1063(737, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1063.Compact ? Mode1063.Expanded : Mode1063.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1063.Hidden) return null;

  return (
    <section className={classNames('component-1063', className, mode === Mode1063.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1063.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3190 id={id + '-3190'} depth={depth + 1} onSelect={onSelect} />
        <Component3191 id={id + '-3191'} depth={depth + 1} onSelect={onSelect} />
        <Component3192 id={id + '-3192'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3406 } from '../c34/c3406';
import { Component3407 } from '../c34/c3407';
import { Component3408 } from '../c34/c3408';

interface Item1135<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1135 { Compact, Expanded, Hidden }

export interface Component1135Props extends BaseProps {
  label?: string;
  initialMode?: Mode1135;
  children?: ReactNode;
}

function computeItems1135(seed: number, size: number): Item1135[] {
  const items: Item1135[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 327) % 997 });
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

export function Component1135({ id, depth, className, onSelect, label = 'Component 1135', initialMode = Mode1135.Compact }: Component1135Props) {
  const [mode, setMode] = useState<Mode1135>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1135(327, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1135.Compact ? Mode1135.Expanded : Mode1135.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1135.Hidden) return null;

  return (
    <section className={classNames('component-1135', className, mode === Mode1135.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1135.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3406 id={id + '-3406'} depth={depth + 1} onSelect={onSelect} />
        <Component3407 id={id + '-3407'} depth={depth + 1} onSelect={onSelect} />
        <Component3408 id={id + '-3408'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

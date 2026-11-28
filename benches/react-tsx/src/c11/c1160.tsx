import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3481 } from '../c34/c3481';
import { Component3482 } from '../c34/c3482';
import { Component3483 } from '../c34/c3483';

interface Item1160<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1160 { Compact, Expanded, Hidden }

export interface Component1160Props extends BaseProps {
  label?: string;
  initialMode?: Mode1160;
  children?: ReactNode;
}

function computeItems1160(seed: number, size: number): Item1160[] {
  const items: Item1160[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 411) % 997 });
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

export function Component1160({ id, depth, className, onSelect, label = 'Component 1160', initialMode = Mode1160.Compact }: Component1160Props) {
  const [mode, setMode] = useState<Mode1160>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1160(411, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1160.Compact ? Mode1160.Expanded : Mode1160.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1160.Hidden) return null;

  return (
    <section className={classNames('component-1160', className, mode === Mode1160.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1160.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3481 id={id + '-3481'} depth={depth + 1} onSelect={onSelect} />
        <Component3482 id={id + '-3482'} depth={depth + 1} onSelect={onSelect} />
        <Component3483 id={id + '-3483'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

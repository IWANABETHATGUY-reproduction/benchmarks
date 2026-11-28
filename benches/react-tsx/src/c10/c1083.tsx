import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3250 } from '../c32/c3250';
import { Component3251 } from '../c32/c3251';
import { Component3252 } from '../c32/c3252';

interface Item1083<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1083 { Compact, Expanded, Hidden }

export interface Component1083Props extends BaseProps {
  label?: string;
  initialMode?: Mode1083;
  children?: ReactNode;
}

function computeItems1083(seed: number, size: number): Item1083[] {
  const items: Item1083[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 919) % 997 });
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

export function Component1083({ id, depth, className, onSelect, label = 'Component 1083', initialMode = Mode1083.Compact }: Component1083Props) {
  const [mode, setMode] = useState<Mode1083>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1083(919, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1083.Compact ? Mode1083.Expanded : Mode1083.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1083.Hidden) return null;

  return (
    <section className={classNames('component-1083', className, mode === Mode1083.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1083.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3250 id={id + '-3250'} depth={depth + 1} onSelect={onSelect} />
        <Component3251 id={id + '-3251'} depth={depth + 1} onSelect={onSelect} />
        <Component3252 id={id + '-3252'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

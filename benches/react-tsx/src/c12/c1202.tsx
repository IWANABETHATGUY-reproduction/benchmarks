import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3607 } from '../c36/c3607';
import { Component3608 } from '../c36/c3608';
import { Component3609 } from '../c36/c3609';

interface Item1202<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1202 { Compact, Expanded, Hidden }

export interface Component1202Props extends BaseProps {
  label?: string;
  initialMode?: Mode1202;
  children?: ReactNode;
}

function computeItems1202(seed: number, size: number): Item1202[] {
  const items: Item1202[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component1202({ id, depth, className, onSelect, label = 'Component 1202', initialMode = Mode1202.Compact }: Component1202Props) {
  const [mode, setMode] = useState<Mode1202>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1202(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1202.Compact ? Mode1202.Expanded : Mode1202.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1202.Hidden) return null;

  return (
    <section className={classNames('component-1202', className, mode === Mode1202.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1202.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3607 id={id + '-3607'} depth={depth + 1} onSelect={onSelect} />
        <Component3608 id={id + '-3608'} depth={depth + 1} onSelect={onSelect} />
        <Component3609 id={id + '-3609'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

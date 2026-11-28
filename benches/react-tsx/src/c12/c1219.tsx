import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3658 } from '../c36/c3658';
import { Component3659 } from '../c36/c3659';
import { Component3660 } from '../c36/c3660';

interface Item1219<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1219 { Compact, Expanded, Hidden }

export interface Component1219Props extends BaseProps {
  label?: string;
  initialMode?: Mode1219;
  children?: ReactNode;
}

function computeItems1219(seed: number, size: number): Item1219[] {
  const items: Item1219[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 81) % 997 });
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

export function Component1219({ id, depth, className, onSelect, label = 'Component 1219', initialMode = Mode1219.Compact }: Component1219Props) {
  const [mode, setMode] = useState<Mode1219>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1219(81, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1219.Compact ? Mode1219.Expanded : Mode1219.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1219.Hidden) return null;

  return (
    <section className={classNames('component-1219', className, mode === Mode1219.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1219.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3658 id={id + '-3658'} depth={depth + 1} onSelect={onSelect} />
        <Component3659 id={id + '-3659'} depth={depth + 1} onSelect={onSelect} />
        <Component3660 id={id + '-3660'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3676 } from '../c36/c3676';
import { Component3677 } from '../c36/c3677';
import { Component3678 } from '../c36/c3678';

interface Item1225<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1225 { Compact, Expanded, Hidden }

export interface Component1225Props extends BaseProps {
  label?: string;
  initialMode?: Mode1225;
  children?: ReactNode;
}

function computeItems1225(seed: number, size: number): Item1225[] {
  const items: Item1225[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 402) % 997 });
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

export function Component1225({ id, depth, className, onSelect, label = 'Component 1225', initialMode = Mode1225.Compact }: Component1225Props) {
  const [mode, setMode] = useState<Mode1225>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1225(402, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1225.Compact ? Mode1225.Expanded : Mode1225.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1225.Hidden) return null;

  return (
    <section className={classNames('component-1225', className, mode === Mode1225.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1225.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3676 id={id + '-3676'} depth={depth + 1} onSelect={onSelect} />
        <Component3677 id={id + '-3677'} depth={depth + 1} onSelect={onSelect} />
        <Component3678 id={id + '-3678'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

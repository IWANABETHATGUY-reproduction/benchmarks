import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3964 } from '../c39/c3964';
import { Component3965 } from '../c39/c3965';
import { Component3966 } from '../c39/c3966';

interface Item1321<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1321 { Compact, Expanded, Hidden }

export interface Component1321Props extends BaseProps {
  label?: string;
  initialMode?: Mode1321;
  children?: ReactNode;
}

function computeItems1321(seed: number, size: number): Item1321[] {
  const items: Item1321[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 652) % 997 });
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

export function Component1321({ id, depth, className, onSelect, label = 'Component 1321', initialMode = Mode1321.Compact }: Component1321Props) {
  const [mode, setMode] = useState<Mode1321>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1321(652, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1321.Compact ? Mode1321.Expanded : Mode1321.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1321.Hidden) return null;

  return (
    <section className={classNames('component-1321', className, mode === Mode1321.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1321.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3964 id={id + '-3964'} depth={depth + 1} onSelect={onSelect} />
        <Component3965 id={id + '-3965'} depth={depth + 1} onSelect={onSelect} />
        <Component3966 id={id + '-3966'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

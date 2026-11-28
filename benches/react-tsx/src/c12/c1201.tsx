import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3604 } from '../c36/c3604';
import { Component3605 } from '../c36/c3605';
import { Component3606 } from '../c36/c3606';

interface Item1201<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1201 { Compact, Expanded, Hidden }

export interface Component1201Props extends BaseProps {
  label?: string;
  initialMode?: Mode1201;
  children?: ReactNode;
}

function computeItems1201(seed: number, size: number): Item1201[] {
  const items: Item1201[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 964) % 997 });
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

export function Component1201({ id, depth, className, onSelect, label = 'Component 1201', initialMode = Mode1201.Compact }: Component1201Props) {
  const [mode, setMode] = useState<Mode1201>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1201(964, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1201.Compact ? Mode1201.Expanded : Mode1201.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1201.Hidden) return null;

  return (
    <section className={classNames('component-1201', className, mode === Mode1201.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1201.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3604 id={id + '-3604'} depth={depth + 1} onSelect={onSelect} />
        <Component3605 id={id + '-3605'} depth={depth + 1} onSelect={onSelect} />
        <Component3606 id={id + '-3606'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3169 } from '../c31/c3169';
import { Component3170 } from '../c31/c3170';
import { Component3171 } from '../c31/c3171';

interface Item1056<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1056 { Compact, Expanded, Hidden }

export interface Component1056Props extends BaseProps {
  label?: string;
  initialMode?: Mode1056;
  children?: ReactNode;
}

function computeItems1056(seed: number, size: number): Item1056[] {
  const items: Item1056[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 766) % 997 });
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

export function Component1056({ id, depth, className, onSelect, label = 'Component 1056', initialMode = Mode1056.Compact }: Component1056Props) {
  const [mode, setMode] = useState<Mode1056>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1056(766, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1056.Compact ? Mode1056.Expanded : Mode1056.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1056.Hidden) return null;

  return (
    <section className={classNames('component-1056', className, mode === Mode1056.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1056.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3169 id={id + '-3169'} depth={depth + 1} onSelect={onSelect} />
        <Component3170 id={id + '-3170'} depth={depth + 1} onSelect={onSelect} />
        <Component3171 id={id + '-3171'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

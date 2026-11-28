import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3436 } from '../c34/c3436';
import { Component3437 } from '../c34/c3437';
import { Component3438 } from '../c34/c3438';

interface Item1145<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1145 { Compact, Expanded, Hidden }

export interface Component1145Props extends BaseProps {
  label?: string;
  initialMode?: Mode1145;
  children?: ReactNode;
}

function computeItems1145(seed: number, size: number): Item1145[] {
  const items: Item1145[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 127) % 997 });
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

export function Component1145({ id, depth, className, onSelect, label = 'Component 1145', initialMode = Mode1145.Compact }: Component1145Props) {
  const [mode, setMode] = useState<Mode1145>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1145(127, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1145.Compact ? Mode1145.Expanded : Mode1145.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1145.Hidden) return null;

  return (
    <section className={classNames('component-1145', className, mode === Mode1145.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1145.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3436 id={id + '-3436'} depth={depth + 1} onSelect={onSelect} />
        <Component3437 id={id + '-3437'} depth={depth + 1} onSelect={onSelect} />
        <Component3438 id={id + '-3438'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

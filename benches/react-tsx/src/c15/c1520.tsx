import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4561 } from '../c45/c4561';
import { Component4562 } from '../c45/c4562';
import { Component4563 } from '../c45/c4563';

interface Item1520<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1520 { Compact, Expanded, Hidden }

export interface Component1520Props extends BaseProps {
  label?: string;
  initialMode?: Mode1520;
  children?: ReactNode;
}

function computeItems1520(seed: number, size: number): Item1520[] {
  const items: Item1520[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 266) % 997 });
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

export function Component1520({ id, depth, className, onSelect, label = 'Component 1520', initialMode = Mode1520.Compact }: Component1520Props) {
  const [mode, setMode] = useState<Mode1520>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1520(266, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1520.Compact ? Mode1520.Expanded : Mode1520.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1520.Hidden) return null;

  return (
    <section className={classNames('component-1520', className, mode === Mode1520.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1520.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4561 id={id + '-4561'} depth={depth + 1} onSelect={onSelect} />
        <Component4562 id={id + '-4562'} depth={depth + 1} onSelect={onSelect} />
        <Component4563 id={id + '-4563'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3643 } from '../c36/c3643';
import { Component3644 } from '../c36/c3644';
import { Component3645 } from '../c36/c3645';

interface Item1214<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1214 { Compact, Expanded, Hidden }

export interface Component1214Props extends BaseProps {
  label?: string;
  initialMode?: Mode1214;
  children?: ReactNode;
}

function computeItems1214(seed: number, size: number): Item1214[] {
  const items: Item1214[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 12) % 997 });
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

export function Component1214({ id, depth, className, onSelect, label = 'Component 1214', initialMode = Mode1214.Compact }: Component1214Props) {
  const [mode, setMode] = useState<Mode1214>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1214(12, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1214.Compact ? Mode1214.Expanded : Mode1214.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1214.Hidden) return null;

  return (
    <section className={classNames('component-1214', className, mode === Mode1214.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1214.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3643 id={id + '-3643'} depth={depth + 1} onSelect={onSelect} />
        <Component3644 id={id + '-3644'} depth={depth + 1} onSelect={onSelect} />
        <Component3645 id={id + '-3645'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

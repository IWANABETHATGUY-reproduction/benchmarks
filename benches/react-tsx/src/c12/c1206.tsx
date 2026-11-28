import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3619 } from '../c36/c3619';
import { Component3620 } from '../c36/c3620';
import { Component3621 } from '../c36/c3621';

interface Item1206<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1206 { Compact, Expanded, Hidden }

export interface Component1206Props extends BaseProps {
  label?: string;
  initialMode?: Mode1206;
  children?: ReactNode;
}

function computeItems1206(seed: number, size: number): Item1206[] {
  const items: Item1206[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 76) % 997 });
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

export function Component1206({ id, depth, className, onSelect, label = 'Component 1206', initialMode = Mode1206.Compact }: Component1206Props) {
  const [mode, setMode] = useState<Mode1206>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1206(76, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1206.Compact ? Mode1206.Expanded : Mode1206.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1206.Hidden) return null;

  return (
    <section className={classNames('component-1206', className, mode === Mode1206.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1206.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3619 id={id + '-3619'} depth={depth + 1} onSelect={onSelect} />
        <Component3620 id={id + '-3620'} depth={depth + 1} onSelect={onSelect} />
        <Component3621 id={id + '-3621'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

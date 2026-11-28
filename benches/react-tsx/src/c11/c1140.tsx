import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3421 } from '../c34/c3421';
import { Component3422 } from '../c34/c3422';
import { Component3423 } from '../c34/c3423';

interface Item1140<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1140 { Compact, Expanded, Hidden }

export interface Component1140Props extends BaseProps {
  label?: string;
  initialMode?: Mode1140;
  children?: ReactNode;
}

function computeItems1140(seed: number, size: number): Item1140[] {
  const items: Item1140[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 538) % 997 });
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

export function Component1140({ id, depth, className, onSelect, label = 'Component 1140', initialMode = Mode1140.Compact }: Component1140Props) {
  const [mode, setMode] = useState<Mode1140>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1140(538, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1140.Compact ? Mode1140.Expanded : Mode1140.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1140.Hidden) return null;

  return (
    <section className={classNames('component-1140', className, mode === Mode1140.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1140.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3421 id={id + '-3421'} depth={depth + 1} onSelect={onSelect} />
        <Component3422 id={id + '-3422'} depth={depth + 1} onSelect={onSelect} />
        <Component3423 id={id + '-3423'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

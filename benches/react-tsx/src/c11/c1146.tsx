import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3439 } from '../c34/c3439';
import { Component3440 } from '../c34/c3440';
import { Component3441 } from '../c34/c3441';

interface Item1146<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1146 { Compact, Expanded, Hidden }

export interface Component1146Props extends BaseProps {
  label?: string;
  initialMode?: Mode1146;
  children?: ReactNode;
}

function computeItems1146(seed: number, size: number): Item1146[] {
  const items: Item1146[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 251) % 997 });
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

export function Component1146({ id, depth, className, onSelect, label = 'Component 1146', initialMode = Mode1146.Compact }: Component1146Props) {
  const [mode, setMode] = useState<Mode1146>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1146(251, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1146.Compact ? Mode1146.Expanded : Mode1146.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1146.Hidden) return null;

  return (
    <section className={classNames('component-1146', className, mode === Mode1146.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1146.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3439 id={id + '-3439'} depth={depth + 1} onSelect={onSelect} />
        <Component3440 id={id + '-3440'} depth={depth + 1} onSelect={onSelect} />
        <Component3441 id={id + '-3441'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

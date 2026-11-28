import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2185 } from '../c21/c2185';
import { Component2186 } from '../c21/c2186';
import { Component2187 } from '../c21/c2187';

interface Item728<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode728 { Compact, Expanded, Hidden }

export interface Component728Props extends BaseProps {
  label?: string;
  initialMode?: Mode728;
  children?: ReactNode;
}

function computeItems728(seed: number, size: number): Item728[] {
  const items: Item728[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 2) % 997 });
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

export function Component728({ id, depth, className, onSelect, label = 'Component 728', initialMode = Mode728.Compact }: Component728Props) {
  const [mode, setMode] = useState<Mode728>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems728(2, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode728.Compact ? Mode728.Expanded : Mode728.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode728.Hidden) return null;

  return (
    <section className={classNames('component-728', className, mode === Mode728.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode728.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2185 id={id + '-2185'} depth={depth + 1} onSelect={onSelect} />
        <Component2186 id={id + '-2186'} depth={depth + 1} onSelect={onSelect} />
        <Component2187 id={id + '-2187'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

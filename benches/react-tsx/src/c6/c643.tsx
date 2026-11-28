import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1930 } from '../c19/c1930';
import { Component1931 } from '../c19/c1931';
import { Component1932 } from '../c19/c1932';

interface Item643<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode643 { Compact, Expanded, Hidden }

export interface Component643Props extends BaseProps {
  label?: string;
  initialMode?: Mode643;
  children?: ReactNode;
}

function computeItems643(seed: number, size: number): Item643[] {
  const items: Item643[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 804) % 997 });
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

export function Component643({ id, depth, className, onSelect, label = 'Component 643', initialMode = Mode643.Compact }: Component643Props) {
  const [mode, setMode] = useState<Mode643>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems643(804, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode643.Compact ? Mode643.Expanded : Mode643.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode643.Hidden) return null;

  return (
    <section className={classNames('component-643', className, mode === Mode643.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode643.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1930 id={id + '-1930'} depth={depth + 1} onSelect={onSelect} />
        <Component1931 id={id + '-1931'} depth={depth + 1} onSelect={onSelect} />
        <Component1932 id={id + '-1932'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component277 } from '../c2/c277';
import { Component278 } from '../c2/c278';
import { Component279 } from '../c2/c279';

interface Item92<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode92 { Compact, Expanded, Hidden }

export interface Component92Props extends BaseProps {
  label?: string;
  initialMode?: Mode92;
  children?: ReactNode;
}

function computeItems92(seed: number, size: number): Item92[] {
  const items: Item92[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 654) % 997 });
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

export function Component92({ id, depth, className, onSelect, label = 'Component 92', initialMode = Mode92.Compact }: Component92Props) {
  const [mode, setMode] = useState<Mode92>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems92(654, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode92.Compact ? Mode92.Expanded : Mode92.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode92.Hidden) return null;

  return (
    <section className={classNames('component-92', className, mode === Mode92.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode92.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component277 id={id + '-277'} depth={depth + 1} onSelect={onSelect} />
        <Component278 id={id + '-278'} depth={depth + 1} onSelect={onSelect} />
        <Component279 id={id + '-279'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1597 } from '../c15/c1597';
import { Component1598 } from '../c15/c1598';
import { Component1599 } from '../c15/c1599';

interface Item532<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode532 { Compact, Expanded, Hidden }

export interface Component532Props extends BaseProps {
  label?: string;
  initialMode?: Mode532;
  children?: ReactNode;
}

function computeItems532(seed: number, size: number): Item532[] {
  const items: Item532[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 908) % 997 });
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

export function Component532({ id, depth, className, onSelect, label = 'Component 532', initialMode = Mode532.Compact }: Component532Props) {
  const [mode, setMode] = useState<Mode532>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems532(908, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode532.Compact ? Mode532.Expanded : Mode532.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode532.Hidden) return null;

  return (
    <section className={classNames('component-532', className, mode === Mode532.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode532.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1597 id={id + '-1597'} depth={depth + 1} onSelect={onSelect} />
        <Component1598 id={id + '-1598'} depth={depth + 1} onSelect={onSelect} />
        <Component1599 id={id + '-1599'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

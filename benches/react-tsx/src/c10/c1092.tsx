import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3277 } from '../c32/c3277';
import { Component3278 } from '../c32/c3278';
import { Component3279 } from '../c32/c3279';

interface Item1092<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1092 { Compact, Expanded, Hidden }

export interface Component1092Props extends BaseProps {
  label?: string;
  initialMode?: Mode1092;
  children?: ReactNode;
}

function computeItems1092(seed: number, size: number): Item1092[] {
  const items: Item1092[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 735) % 997 });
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

export function Component1092({ id, depth, className, onSelect, label = 'Component 1092', initialMode = Mode1092.Compact }: Component1092Props) {
  const [mode, setMode] = useState<Mode1092>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1092(735, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1092.Compact ? Mode1092.Expanded : Mode1092.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1092.Hidden) return null;

  return (
    <section className={classNames('component-1092', className, mode === Mode1092.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1092.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3277 id={id + '-3277'} depth={depth + 1} onSelect={onSelect} />
        <Component3278 id={id + '-3278'} depth={depth + 1} onSelect={onSelect} />
        <Component3279 id={id + '-3279'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

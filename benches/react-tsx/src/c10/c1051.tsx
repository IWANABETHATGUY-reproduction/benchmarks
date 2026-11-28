import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3154 } from '../c31/c3154';
import { Component3155 } from '../c31/c3155';
import { Component3156 } from '../c31/c3156';

interface Item1051<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1051 { Compact, Expanded, Hidden }

export interface Component1051Props extends BaseProps {
  label?: string;
  initialMode?: Mode1051;
  children?: ReactNode;
}

function computeItems1051(seed: number, size: number): Item1051[] {
  const items: Item1051[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 392) % 997 });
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

export function Component1051({ id, depth, className, onSelect, label = 'Component 1051', initialMode = Mode1051.Compact }: Component1051Props) {
  const [mode, setMode] = useState<Mode1051>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1051(392, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1051.Compact ? Mode1051.Expanded : Mode1051.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1051.Hidden) return null;

  return (
    <section className={classNames('component-1051', className, mode === Mode1051.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1051.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3154 id={id + '-3154'} depth={depth + 1} onSelect={onSelect} />
        <Component3155 id={id + '-3155'} depth={depth + 1} onSelect={onSelect} />
        <Component3156 id={id + '-3156'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

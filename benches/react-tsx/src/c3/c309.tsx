import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component928 } from '../c9/c928';
import { Component929 } from '../c9/c929';
import { Component930 } from '../c9/c930';

interface Item309<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode309 { Compact, Expanded, Hidden }

export interface Component309Props extends BaseProps {
  label?: string;
  initialMode?: Mode309;
  children?: ReactNode;
}

function computeItems309(seed: number, size: number): Item309[] {
  const items: Item309[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 429) % 997 });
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

export function Component309({ id, depth, className, onSelect, label = 'Component 309', initialMode = Mode309.Compact }: Component309Props) {
  const [mode, setMode] = useState<Mode309>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems309(429, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode309.Compact ? Mode309.Expanded : Mode309.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode309.Hidden) return null;

  return (
    <section className={classNames('component-309', className, mode === Mode309.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode309.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component928 id={id + '-928'} depth={depth + 1} onSelect={onSelect} />
        <Component929 id={id + '-929'} depth={depth + 1} onSelect={onSelect} />
        <Component930 id={id + '-930'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

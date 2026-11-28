import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2920 } from '../c29/c2920';
import { Component2921 } from '../c29/c2921';
import { Component2922 } from '../c29/c2922';

interface Item973<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode973 { Compact, Expanded, Hidden }

export interface Component973Props extends BaseProps {
  label?: string;
  initialMode?: Mode973;
  children?: ReactNode;
}

function computeItems973(seed: number, size: number): Item973[] {
  const items: Item973[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 387) % 997 });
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

export function Component973({ id, depth, className, onSelect, label = 'Component 973', initialMode = Mode973.Compact }: Component973Props) {
  const [mode, setMode] = useState<Mode973>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems973(387, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode973.Compact ? Mode973.Expanded : Mode973.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode973.Hidden) return null;

  return (
    <section className={classNames('component-973', className, mode === Mode973.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode973.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2920 id={id + '-2920'} depth={depth + 1} onSelect={onSelect} />
        <Component2921 id={id + '-2921'} depth={depth + 1} onSelect={onSelect} />
        <Component2922 id={id + '-2922'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

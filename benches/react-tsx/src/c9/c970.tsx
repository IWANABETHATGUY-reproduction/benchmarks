import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2911 } from '../c29/c2911';
import { Component2912 } from '../c29/c2912';
import { Component2913 } from '../c29/c2913';

interface Item970<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode970 { Compact, Expanded, Hidden }

export interface Component970Props extends BaseProps {
  label?: string;
  initialMode?: Mode970;
  children?: ReactNode;
}

function computeItems970(seed: number, size: number): Item970[] {
  const items: Item970[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 544) % 997 });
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

export function Component970({ id, depth, className, onSelect, label = 'Component 970', initialMode = Mode970.Compact }: Component970Props) {
  const [mode, setMode] = useState<Mode970>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems970(544, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode970.Compact ? Mode970.Expanded : Mode970.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode970.Hidden) return null;

  return (
    <section className={classNames('component-970', className, mode === Mode970.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode970.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2911 id={id + '-2911'} depth={depth + 1} onSelect={onSelect} />
        <Component2912 id={id + '-2912'} depth={depth + 1} onSelect={onSelect} />
        <Component2913 id={id + '-2913'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

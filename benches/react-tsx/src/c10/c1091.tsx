import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3274 } from '../c32/c3274';
import { Component3275 } from '../c32/c3275';
import { Component3276 } from '../c32/c3276';

interface Item1091<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1091 { Compact, Expanded, Hidden }

export interface Component1091Props extends BaseProps {
  label?: string;
  initialMode?: Mode1091;
  children?: ReactNode;
}

function computeItems1091(seed: number, size: number): Item1091[] {
  const items: Item1091[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 556) % 997 });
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

export function Component1091({ id, depth, className, onSelect, label = 'Component 1091', initialMode = Mode1091.Compact }: Component1091Props) {
  const [mode, setMode] = useState<Mode1091>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1091(556, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1091.Compact ? Mode1091.Expanded : Mode1091.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1091.Hidden) return null;

  return (
    <section className={classNames('component-1091', className, mode === Mode1091.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1091.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3274 id={id + '-3274'} depth={depth + 1} onSelect={onSelect} />
        <Component3275 id={id + '-3275'} depth={depth + 1} onSelect={onSelect} />
        <Component3276 id={id + '-3276'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

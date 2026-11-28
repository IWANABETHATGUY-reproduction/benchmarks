import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1024 } from '../c10/c1024';
import { Component1025 } from '../c10/c1025';
import { Component1026 } from '../c10/c1026';

interface Item341<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode341 { Compact, Expanded, Hidden }

export interface Component341Props extends BaseProps {
  label?: string;
  initialMode?: Mode341;
  children?: ReactNode;
}

function computeItems341(seed: number, size: number): Item341[] {
  const items: Item341[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 197) % 997 });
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

export function Component341({ id, depth, className, onSelect, label = 'Component 341', initialMode = Mode341.Compact }: Component341Props) {
  const [mode, setMode] = useState<Mode341>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems341(197, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode341.Compact ? Mode341.Expanded : Mode341.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode341.Hidden) return null;

  return (
    <section className={classNames('component-341', className, mode === Mode341.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode341.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1024 id={id + '-1024'} depth={depth + 1} onSelect={onSelect} />
        <Component1025 id={id + '-1025'} depth={depth + 1} onSelect={onSelect} />
        <Component1026 id={id + '-1026'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

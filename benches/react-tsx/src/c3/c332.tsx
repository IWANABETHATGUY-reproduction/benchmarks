import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component997 } from '../c9/c997';
import { Component998 } from '../c9/c998';
import { Component999 } from '../c9/c999';

interface Item332<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode332 { Compact, Expanded, Hidden }

export interface Component332Props extends BaseProps {
  label?: string;
  initialMode?: Mode332;
  children?: ReactNode;
}

function computeItems332(seed: number, size: number): Item332[] {
  const items: Item332[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 662) % 997 });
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

export function Component332({ id, depth, className, onSelect, label = 'Component 332', initialMode = Mode332.Compact }: Component332Props) {
  const [mode, setMode] = useState<Mode332>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems332(662, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode332.Compact ? Mode332.Expanded : Mode332.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode332.Hidden) return null;

  return (
    <section className={classNames('component-332', className, mode === Mode332.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode332.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component997 id={id + '-997'} depth={depth + 1} onSelect={onSelect} />
        <Component998 id={id + '-998'} depth={depth + 1} onSelect={onSelect} />
        <Component999 id={id + '-999'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

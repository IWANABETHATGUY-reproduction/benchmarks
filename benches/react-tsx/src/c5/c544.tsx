import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1633 } from '../c16/c1633';
import { Component1634 } from '../c16/c1634';
import { Component1635 } from '../c16/c1635';

interface Item544<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode544 { Compact, Expanded, Hidden }

export interface Component544Props extends BaseProps {
  label?: string;
  initialMode?: Mode544;
  children?: ReactNode;
}

function computeItems544(seed: number, size: number): Item544[] {
  const items: Item544[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 873) % 997 });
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

export function Component544({ id, depth, className, onSelect, label = 'Component 544', initialMode = Mode544.Compact }: Component544Props) {
  const [mode, setMode] = useState<Mode544>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems544(873, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode544.Compact ? Mode544.Expanded : Mode544.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode544.Hidden) return null;

  return (
    <section className={classNames('component-544', className, mode === Mode544.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode544.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1633 id={id + '-1633'} depth={depth + 1} onSelect={onSelect} />
        <Component1634 id={id + '-1634'} depth={depth + 1} onSelect={onSelect} />
        <Component1635 id={id + '-1635'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

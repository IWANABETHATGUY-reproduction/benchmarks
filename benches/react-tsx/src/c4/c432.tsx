import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1297 } from '../c12/c1297';
import { Component1298 } from '../c12/c1298';
import { Component1299 } from '../c12/c1299';

interface Item432<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode432 { Compact, Expanded, Hidden }

export interface Component432Props extends BaseProps {
  label?: string;
  initialMode?: Mode432;
  children?: ReactNode;
}

function computeItems432(seed: number, size: number): Item432[] {
  const items: Item432[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 775) % 997 });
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

export function Component432({ id, depth, className, onSelect, label = 'Component 432', initialMode = Mode432.Compact }: Component432Props) {
  const [mode, setMode] = useState<Mode432>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems432(775, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode432.Compact ? Mode432.Expanded : Mode432.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode432.Hidden) return null;

  return (
    <section className={classNames('component-432', className, mode === Mode432.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode432.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1297 id={id + '-1297'} depth={depth + 1} onSelect={onSelect} />
        <Component1298 id={id + '-1298'} depth={depth + 1} onSelect={onSelect} />
        <Component1299 id={id + '-1299'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

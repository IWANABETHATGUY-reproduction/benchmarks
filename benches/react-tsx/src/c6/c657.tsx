import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1972 } from '../c19/c1972';
import { Component1973 } from '../c19/c1973';
import { Component1974 } from '../c19/c1974';

interface Item657<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode657 { Compact, Expanded, Hidden }

export interface Component657Props extends BaseProps {
  label?: string;
  initialMode?: Mode657;
  children?: ReactNode;
}

function computeItems657(seed: number, size: number): Item657[] {
  const items: Item657[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 40) % 997 });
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

export function Component657({ id, depth, className, onSelect, label = 'Component 657', initialMode = Mode657.Compact }: Component657Props) {
  const [mode, setMode] = useState<Mode657>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems657(40, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode657.Compact ? Mode657.Expanded : Mode657.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode657.Hidden) return null;

  return (
    <section className={classNames('component-657', className, mode === Mode657.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode657.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1972 id={id + '-1972'} depth={depth + 1} onSelect={onSelect} />
        <Component1973 id={id + '-1973'} depth={depth + 1} onSelect={onSelect} />
        <Component1974 id={id + '-1974'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

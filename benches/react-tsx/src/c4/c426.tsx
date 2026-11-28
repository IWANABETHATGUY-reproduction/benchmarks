import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1279 } from '../c12/c1279';
import { Component1280 } from '../c12/c1280';
import { Component1281 } from '../c12/c1281';

interface Item426<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode426 { Compact, Expanded, Hidden }

export interface Component426Props extends BaseProps {
  label?: string;
  initialMode?: Mode426;
  children?: ReactNode;
}

function computeItems426(seed: number, size: number): Item426[] {
  const items: Item426[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 625) % 997 });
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

export function Component426({ id, depth, className, onSelect, label = 'Component 426', initialMode = Mode426.Compact }: Component426Props) {
  const [mode, setMode] = useState<Mode426>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems426(625, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode426.Compact ? Mode426.Expanded : Mode426.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode426.Hidden) return null;

  return (
    <section className={classNames('component-426', className, mode === Mode426.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode426.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1279 id={id + '-1279'} depth={depth + 1} onSelect={onSelect} />
        <Component1280 id={id + '-1280'} depth={depth + 1} onSelect={onSelect} />
        <Component1281 id={id + '-1281'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

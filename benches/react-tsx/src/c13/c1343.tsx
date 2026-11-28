import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4030 } from '../c40/c4030';
import { Component4031 } from '../c40/c4031';
import { Component4032 } from '../c40/c4032';

interface Item1343<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1343 { Compact, Expanded, Hidden }

export interface Component1343Props extends BaseProps {
  label?: string;
  initialMode?: Mode1343;
  children?: ReactNode;
}

function computeItems1343(seed: number, size: number): Item1343[] {
  const items: Item1343[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 819) % 997 });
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

export function Component1343({ id, depth, className, onSelect, label = 'Component 1343', initialMode = Mode1343.Compact }: Component1343Props) {
  const [mode, setMode] = useState<Mode1343>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1343(819, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1343.Compact ? Mode1343.Expanded : Mode1343.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1343.Hidden) return null;

  return (
    <section className={classNames('component-1343', className, mode === Mode1343.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1343.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4030 id={id + '-4030'} depth={depth + 1} onSelect={onSelect} />
        <Component4031 id={id + '-4031'} depth={depth + 1} onSelect={onSelect} />
        <Component4032 id={id + '-4032'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

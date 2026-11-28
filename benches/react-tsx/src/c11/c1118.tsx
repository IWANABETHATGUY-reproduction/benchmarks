import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3355 } from '../c33/c3355';
import { Component3356 } from '../c33/c3356';
import { Component3357 } from '../c33/c3357';

interface Item1118<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1118 { Compact, Expanded, Hidden }

export interface Component1118Props extends BaseProps {
  label?: string;
  initialMode?: Mode1118;
  children?: ReactNode;
}

function computeItems1118(seed: number, size: number): Item1118[] {
  const items: Item1118[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 642) % 997 });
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

export function Component1118({ id, depth, className, onSelect, label = 'Component 1118', initialMode = Mode1118.Compact }: Component1118Props) {
  const [mode, setMode] = useState<Mode1118>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1118(642, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1118.Compact ? Mode1118.Expanded : Mode1118.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1118.Hidden) return null;

  return (
    <section className={classNames('component-1118', className, mode === Mode1118.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1118.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3355 id={id + '-3355'} depth={depth + 1} onSelect={onSelect} />
        <Component3356 id={id + '-3356'} depth={depth + 1} onSelect={onSelect} />
        <Component3357 id={id + '-3357'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

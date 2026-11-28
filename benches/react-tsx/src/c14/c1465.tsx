import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4396 } from '../c43/c4396';
import { Component4397 } from '../c43/c4397';
import { Component4398 } from '../c43/c4398';

interface Item1465<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1465 { Compact, Expanded, Hidden }

export interface Component1465Props extends BaseProps {
  label?: string;
  initialMode?: Mode1465;
  children?: ReactNode;
}

function computeItems1465(seed: number, size: number): Item1465[] {
  const items: Item1465[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 424) % 997 });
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

export function Component1465({ id, depth, className, onSelect, label = 'Component 1465', initialMode = Mode1465.Compact }: Component1465Props) {
  const [mode, setMode] = useState<Mode1465>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1465(424, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1465.Compact ? Mode1465.Expanded : Mode1465.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1465.Hidden) return null;

  return (
    <section className={classNames('component-1465', className, mode === Mode1465.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1465.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4396 id={id + '-4396'} depth={depth + 1} onSelect={onSelect} />
        <Component4397 id={id + '-4397'} depth={depth + 1} onSelect={onSelect} />
        <Component4398 id={id + '-4398'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1396 } from '../c13/c1396';
import { Component1397 } from '../c13/c1397';
import { Component1398 } from '../c13/c1398';

interface Item465<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode465 { Compact, Expanded, Hidden }

export interface Component465Props extends BaseProps {
  label?: string;
  initialMode?: Mode465;
  children?: ReactNode;
}

function computeItems465(seed: number, size: number): Item465[] {
  const items: Item465[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 664) % 997 });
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

export function Component465({ id, depth, className, onSelect, label = 'Component 465', initialMode = Mode465.Compact }: Component465Props) {
  const [mode, setMode] = useState<Mode465>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems465(664, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode465.Compact ? Mode465.Expanded : Mode465.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode465.Hidden) return null;

  return (
    <section className={classNames('component-465', className, mode === Mode465.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode465.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1396 id={id + '-1396'} depth={depth + 1} onSelect={onSelect} />
        <Component1397 id={id + '-1397'} depth={depth + 1} onSelect={onSelect} />
        <Component1398 id={id + '-1398'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

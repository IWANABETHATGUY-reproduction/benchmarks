import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4327 } from '../c43/c4327';
import { Component4328 } from '../c43/c4328';
import { Component4329 } from '../c43/c4329';

interface Item1442<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1442 { Compact, Expanded, Hidden }

export interface Component1442Props extends BaseProps {
  label?: string;
  initialMode?: Mode1442;
  children?: ReactNode;
}

function computeItems1442(seed: number, size: number): Item1442[] {
  const items: Item1442[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 731) % 997 });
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

export function Component1442({ id, depth, className, onSelect, label = 'Component 1442', initialMode = Mode1442.Compact }: Component1442Props) {
  const [mode, setMode] = useState<Mode1442>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1442(731, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1442.Compact ? Mode1442.Expanded : Mode1442.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1442.Hidden) return null;

  return (
    <section className={classNames('component-1442', className, mode === Mode1442.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1442.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4327 id={id + '-4327'} depth={depth + 1} onSelect={onSelect} />
        <Component4328 id={id + '-4328'} depth={depth + 1} onSelect={onSelect} />
        <Component4329 id={id + '-4329'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

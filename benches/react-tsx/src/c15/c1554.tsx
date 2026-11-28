import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4663 } from '../c46/c4663';
import { Component4664 } from '../c46/c4664';
import { Component4665 } from '../c46/c4665';

interface Item1554<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1554 { Compact, Expanded, Hidden }

export interface Component1554Props extends BaseProps {
  label?: string;
  initialMode?: Mode1554;
  children?: ReactNode;
}

function computeItems1554(seed: number, size: number): Item1554[] {
  const items: Item1554[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 663) % 997 });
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

export function Component1554({ id, depth, className, onSelect, label = 'Component 1554', initialMode = Mode1554.Compact }: Component1554Props) {
  const [mode, setMode] = useState<Mode1554>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1554(663, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1554.Compact ? Mode1554.Expanded : Mode1554.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1554.Hidden) return null;

  return (
    <section className={classNames('component-1554', className, mode === Mode1554.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1554.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4663 id={id + '-4663'} depth={depth + 1} onSelect={onSelect} />
        <Component4664 id={id + '-4664'} depth={depth + 1} onSelect={onSelect} />
        <Component4665 id={id + '-4665'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

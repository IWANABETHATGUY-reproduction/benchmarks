import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3394 } from '../c33/c3394';
import { Component3395 } from '../c33/c3395';
import { Component3396 } from '../c33/c3396';

interface Item1131<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1131 { Compact, Expanded, Hidden }

export interface Component1131Props extends BaseProps {
  label?: string;
  initialMode?: Mode1131;
  children?: ReactNode;
}

function computeItems1131(seed: number, size: number): Item1131[] {
  const items: Item1131[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 606) % 997 });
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

export function Component1131({ id, depth, className, onSelect, label = 'Component 1131', initialMode = Mode1131.Compact }: Component1131Props) {
  const [mode, setMode] = useState<Mode1131>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1131(606, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1131.Compact ? Mode1131.Expanded : Mode1131.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1131.Hidden) return null;

  return (
    <section className={classNames('component-1131', className, mode === Mode1131.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1131.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3394 id={id + '-3394'} depth={depth + 1} onSelect={onSelect} />
        <Component3395 id={id + '-3395'} depth={depth + 1} onSelect={onSelect} />
        <Component3396 id={id + '-3396'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3259 } from '../c32/c3259';
import { Component3260 } from '../c32/c3260';
import { Component3261 } from '../c32/c3261';

interface Item1086<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1086 { Compact, Expanded, Hidden }

export interface Component1086Props extends BaseProps {
  label?: string;
  initialMode?: Mode1086;
  children?: ReactNode;
}

function computeItems1086(seed: number, size: number): Item1086[] {
  const items: Item1086[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 153) % 997 });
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

export function Component1086({ id, depth, className, onSelect, label = 'Component 1086', initialMode = Mode1086.Compact }: Component1086Props) {
  const [mode, setMode] = useState<Mode1086>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1086(153, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1086.Compact ? Mode1086.Expanded : Mode1086.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1086.Hidden) return null;

  return (
    <section className={classNames('component-1086', className, mode === Mode1086.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1086.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3259 id={id + '-3259'} depth={depth + 1} onSelect={onSelect} />
        <Component3260 id={id + '-3260'} depth={depth + 1} onSelect={onSelect} />
        <Component3261 id={id + '-3261'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

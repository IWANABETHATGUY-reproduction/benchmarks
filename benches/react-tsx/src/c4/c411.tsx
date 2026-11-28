import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1234 } from '../c12/c1234';
import { Component1235 } from '../c12/c1235';
import { Component1236 } from '../c12/c1236';

interface Item411<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode411 { Compact, Expanded, Hidden }

export interface Component411Props extends BaseProps {
  label?: string;
  initialMode?: Mode411;
  children?: ReactNode;
}

function computeItems411(seed: number, size: number): Item411[] {
  const items: Item411[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 492) % 997 });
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

export function Component411({ id, depth, className, onSelect, label = 'Component 411', initialMode = Mode411.Compact }: Component411Props) {
  const [mode, setMode] = useState<Mode411>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems411(492, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode411.Compact ? Mode411.Expanded : Mode411.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode411.Hidden) return null;

  return (
    <section className={classNames('component-411', className, mode === Mode411.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode411.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1234 id={id + '-1234'} depth={depth + 1} onSelect={onSelect} />
        <Component1235 id={id + '-1235'} depth={depth + 1} onSelect={onSelect} />
        <Component1236 id={id + '-1236'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

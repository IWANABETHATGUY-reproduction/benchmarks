import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3460 } from '../c34/c3460';
import { Component3461 } from '../c34/c3461';
import { Component3462 } from '../c34/c3462';

interface Item1153<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1153 { Compact, Expanded, Hidden }

export interface Component1153Props extends BaseProps {
  label?: string;
  initialMode?: Mode1153;
  children?: ReactNode;
}

function computeItems1153(seed: number, size: number): Item1153[] {
  const items: Item1153[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 346) % 997 });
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

export function Component1153({ id, depth, className, onSelect, label = 'Component 1153', initialMode = Mode1153.Compact }: Component1153Props) {
  const [mode, setMode] = useState<Mode1153>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1153(346, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1153.Compact ? Mode1153.Expanded : Mode1153.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1153.Hidden) return null;

  return (
    <section className={classNames('component-1153', className, mode === Mode1153.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1153.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3460 id={id + '-3460'} depth={depth + 1} onSelect={onSelect} />
        <Component3461 id={id + '-3461'} depth={depth + 1} onSelect={onSelect} />
        <Component3462 id={id + '-3462'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

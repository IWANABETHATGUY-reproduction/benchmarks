import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component331 } from '../c3/c331';
import { Component332 } from '../c3/c332';
import { Component333 } from '../c3/c333';

interface Item110<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode110 { Compact, Expanded, Hidden }

export interface Component110Props extends BaseProps {
  label?: string;
  initialMode?: Mode110;
  children?: ReactNode;
}

function computeItems110(seed: number, size: number): Item110[] {
  const items: Item110[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 3) % 997 });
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

export function Component110({ id, depth, className, onSelect, label = 'Component 110', initialMode = Mode110.Compact }: Component110Props) {
  const [mode, setMode] = useState<Mode110>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems110(3, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode110.Compact ? Mode110.Expanded : Mode110.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode110.Hidden) return null;

  return (
    <section className={classNames('component-110', className, mode === Mode110.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode110.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component331 id={id + '-331'} depth={depth + 1} onSelect={onSelect} />
        <Component332 id={id + '-332'} depth={depth + 1} onSelect={onSelect} />
        <Component333 id={id + '-333'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

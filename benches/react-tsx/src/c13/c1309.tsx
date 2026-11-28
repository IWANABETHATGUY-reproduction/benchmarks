import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3928 } from '../c39/c3928';
import { Component3929 } from '../c39/c3929';
import { Component3930 } from '../c39/c3930';

interface Item1309<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1309 { Compact, Expanded, Hidden }

export interface Component1309Props extends BaseProps {
  label?: string;
  initialMode?: Mode1309;
  children?: ReactNode;
}

function computeItems1309(seed: number, size: number): Item1309[] {
  const items: Item1309[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 464) % 997 });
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

export function Component1309({ id, depth, className, onSelect, label = 'Component 1309', initialMode = Mode1309.Compact }: Component1309Props) {
  const [mode, setMode] = useState<Mode1309>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1309(464, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1309.Compact ? Mode1309.Expanded : Mode1309.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1309.Hidden) return null;

  return (
    <section className={classNames('component-1309', className, mode === Mode1309.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1309.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3928 id={id + '-3928'} depth={depth + 1} onSelect={onSelect} />
        <Component3929 id={id + '-3929'} depth={depth + 1} onSelect={onSelect} />
        <Component3930 id={id + '-3930'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

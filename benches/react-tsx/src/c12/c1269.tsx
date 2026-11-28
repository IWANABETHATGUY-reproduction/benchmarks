import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3808 } from '../c38/c3808';
import { Component3809 } from '../c38/c3809';
import { Component3810 } from '../c38/c3810';

interface Item1269<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1269 { Compact, Expanded, Hidden }

export interface Component1269Props extends BaseProps {
  label?: string;
  initialMode?: Mode1269;
  children?: ReactNode;
}

function computeItems1269(seed: number, size: number): Item1269[] {
  const items: Item1269[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 763) % 997 });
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

export function Component1269({ id, depth, className, onSelect, label = 'Component 1269', initialMode = Mode1269.Compact }: Component1269Props) {
  const [mode, setMode] = useState<Mode1269>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1269(763, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1269.Compact ? Mode1269.Expanded : Mode1269.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1269.Hidden) return null;

  return (
    <section className={classNames('component-1269', className, mode === Mode1269.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1269.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3808 id={id + '-3808'} depth={depth + 1} onSelect={onSelect} />
        <Component3809 id={id + '-3809'} depth={depth + 1} onSelect={onSelect} />
        <Component3810 id={id + '-3810'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

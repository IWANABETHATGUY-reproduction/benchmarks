import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3382 } from '../c33/c3382';
import { Component3383 } from '../c33/c3383';
import { Component3384 } from '../c33/c3384';

interface Item1127<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1127 { Compact, Expanded, Hidden }

export interface Component1127Props extends BaseProps {
  label?: string;
  initialMode?: Mode1127;
  children?: ReactNode;
}

function computeItems1127(seed: number, size: number): Item1127[] {
  const items: Item1127[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 783) % 997 });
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

export function Component1127({ id, depth, className, onSelect, label = 'Component 1127', initialMode = Mode1127.Compact }: Component1127Props) {
  const [mode, setMode] = useState<Mode1127>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1127(783, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1127.Compact ? Mode1127.Expanded : Mode1127.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1127.Hidden) return null;

  return (
    <section className={classNames('component-1127', className, mode === Mode1127.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1127.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3382 id={id + '-3382'} depth={depth + 1} onSelect={onSelect} />
        <Component3383 id={id + '-3383'} depth={depth + 1} onSelect={onSelect} />
        <Component3384 id={id + '-3384'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

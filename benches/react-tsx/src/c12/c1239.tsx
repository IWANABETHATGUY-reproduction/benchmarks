import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3718 } from '../c37/c3718';
import { Component3719 } from '../c37/c3719';
import { Component3720 } from '../c37/c3720';

interface Item1239<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1239 { Compact, Expanded, Hidden }

export interface Component1239Props extends BaseProps {
  label?: string;
  initialMode?: Mode1239;
  children?: ReactNode;
}

function computeItems1239(seed: number, size: number): Item1239[] {
  const items: Item1239[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 427) % 997 });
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

export function Component1239({ id, depth, className, onSelect, label = 'Component 1239', initialMode = Mode1239.Compact }: Component1239Props) {
  const [mode, setMode] = useState<Mode1239>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1239(427, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1239.Compact ? Mode1239.Expanded : Mode1239.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1239.Hidden) return null;

  return (
    <section className={classNames('component-1239', className, mode === Mode1239.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1239.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3718 id={id + '-3718'} depth={depth + 1} onSelect={onSelect} />
        <Component3719 id={id + '-3719'} depth={depth + 1} onSelect={onSelect} />
        <Component3720 id={id + '-3720'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

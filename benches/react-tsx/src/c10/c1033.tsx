import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3100 } from '../c31/c3100';
import { Component3101 } from '../c31/c3101';
import { Component3102 } from '../c31/c3102';

interface Item1033<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1033 { Compact, Expanded, Hidden }

export interface Component1033Props extends BaseProps {
  label?: string;
  initialMode?: Mode1033;
  children?: ReactNode;
}

function computeItems1033(seed: number, size: number): Item1033[] {
  const items: Item1033[] = [];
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

export function Component1033({ id, depth, className, onSelect, label = 'Component 1033', initialMode = Mode1033.Compact }: Component1033Props) {
  const [mode, setMode] = useState<Mode1033>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1033(783, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1033.Compact ? Mode1033.Expanded : Mode1033.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1033.Hidden) return null;

  return (
    <section className={classNames('component-1033', className, mode === Mode1033.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1033.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3100 id={id + '-3100'} depth={depth + 1} onSelect={onSelect} />
        <Component3101 id={id + '-3101'} depth={depth + 1} onSelect={onSelect} />
        <Component3102 id={id + '-3102'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

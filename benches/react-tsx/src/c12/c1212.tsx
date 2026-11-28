import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3637 } from '../c36/c3637';
import { Component3638 } from '../c36/c3638';
import { Component3639 } from '../c36/c3639';

interface Item1212<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1212 { Compact, Expanded, Hidden }

export interface Component1212Props extends BaseProps {
  label?: string;
  initialMode?: Mode1212;
  children?: ReactNode;
}

function computeItems1212(seed: number, size: number): Item1212[] {
  const items: Item1212[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 95) % 997 });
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

export function Component1212({ id, depth, className, onSelect, label = 'Component 1212', initialMode = Mode1212.Compact }: Component1212Props) {
  const [mode, setMode] = useState<Mode1212>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1212(95, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1212.Compact ? Mode1212.Expanded : Mode1212.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1212.Hidden) return null;

  return (
    <section className={classNames('component-1212', className, mode === Mode1212.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1212.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3637 id={id + '-3637'} depth={depth + 1} onSelect={onSelect} />
        <Component3638 id={id + '-3638'} depth={depth + 1} onSelect={onSelect} />
        <Component3639 id={id + '-3639'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

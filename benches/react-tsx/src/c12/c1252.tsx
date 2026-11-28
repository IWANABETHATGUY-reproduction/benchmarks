import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3757 } from '../c37/c3757';
import { Component3758 } from '../c37/c3758';
import { Component3759 } from '../c37/c3759';

interface Item1252<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1252 { Compact, Expanded, Hidden }

export interface Component1252Props extends BaseProps {
  label?: string;
  initialMode?: Mode1252;
  children?: ReactNode;
}

function computeItems1252(seed: number, size: number): Item1252[] {
  const items: Item1252[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 415) % 997 });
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

export function Component1252({ id, depth, className, onSelect, label = 'Component 1252', initialMode = Mode1252.Compact }: Component1252Props) {
  const [mode, setMode] = useState<Mode1252>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1252(415, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1252.Compact ? Mode1252.Expanded : Mode1252.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1252.Hidden) return null;

  return (
    <section className={classNames('component-1252', className, mode === Mode1252.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1252.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3757 id={id + '-3757'} depth={depth + 1} onSelect={onSelect} />
        <Component3758 id={id + '-3758'} depth={depth + 1} onSelect={onSelect} />
        <Component3759 id={id + '-3759'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3061 } from '../c30/c3061';
import { Component3062 } from '../c30/c3062';
import { Component3063 } from '../c30/c3063';

interface Item1020<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1020 { Compact, Expanded, Hidden }

export interface Component1020Props extends BaseProps {
  label?: string;
  initialMode?: Mode1020;
  children?: ReactNode;
}

function computeItems1020(seed: number, size: number): Item1020[] {
  const items: Item1020[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 143) % 997 });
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

export function Component1020({ id, depth, className, onSelect, label = 'Component 1020', initialMode = Mode1020.Compact }: Component1020Props) {
  const [mode, setMode] = useState<Mode1020>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1020(143, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1020.Compact ? Mode1020.Expanded : Mode1020.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1020.Hidden) return null;

  return (
    <section className={classNames('component-1020', className, mode === Mode1020.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1020.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3061 id={id + '-3061'} depth={depth + 1} onSelect={onSelect} />
        <Component3062 id={id + '-3062'} depth={depth + 1} onSelect={onSelect} />
        <Component3063 id={id + '-3063'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

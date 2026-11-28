import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3427 } from '../c34/c3427';
import { Component3428 } from '../c34/c3428';
import { Component3429 } from '../c34/c3429';

interface Item1142<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1142 { Compact, Expanded, Hidden }

export interface Component1142Props extends BaseProps {
  label?: string;
  initialMode?: Mode1142;
  children?: ReactNode;
}

function computeItems1142(seed: number, size: number): Item1142[] {
  const items: Item1142[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 279) % 997 });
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

export function Component1142({ id, depth, className, onSelect, label = 'Component 1142', initialMode = Mode1142.Compact }: Component1142Props) {
  const [mode, setMode] = useState<Mode1142>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1142(279, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1142.Compact ? Mode1142.Expanded : Mode1142.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1142.Hidden) return null;

  return (
    <section className={classNames('component-1142', className, mode === Mode1142.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1142.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3427 id={id + '-3427'} depth={depth + 1} onSelect={onSelect} />
        <Component3428 id={id + '-3428'} depth={depth + 1} onSelect={onSelect} />
        <Component3429 id={id + '-3429'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

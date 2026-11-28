import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3733 } from '../c37/c3733';
import { Component3734 } from '../c37/c3734';
import { Component3735 } from '../c37/c3735';

interface Item1244<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1244 { Compact, Expanded, Hidden }

export interface Component1244Props extends BaseProps {
  label?: string;
  initialMode?: Mode1244;
  children?: ReactNode;
}

function computeItems1244(seed: number, size: number): Item1244[] {
  const items: Item1244[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 308) % 997 });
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

export function Component1244({ id, depth, className, onSelect, label = 'Component 1244', initialMode = Mode1244.Compact }: Component1244Props) {
  const [mode, setMode] = useState<Mode1244>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1244(308, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1244.Compact ? Mode1244.Expanded : Mode1244.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1244.Hidden) return null;

  return (
    <section className={classNames('component-1244', className, mode === Mode1244.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1244.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3733 id={id + '-3733'} depth={depth + 1} onSelect={onSelect} />
        <Component3734 id={id + '-3734'} depth={depth + 1} onSelect={onSelect} />
        <Component3735 id={id + '-3735'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

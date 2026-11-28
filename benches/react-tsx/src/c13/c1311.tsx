import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3934 } from '../c39/c3934';
import { Component3935 } from '../c39/c3935';
import { Component3936 } from '../c39/c3936';

interface Item1311<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1311 { Compact, Expanded, Hidden }

export interface Component1311Props extends BaseProps {
  label?: string;
  initialMode?: Mode1311;
  children?: ReactNode;
}

function computeItems1311(seed: number, size: number): Item1311[] {
  const items: Item1311[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 351) % 997 });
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

export function Component1311({ id, depth, className, onSelect, label = 'Component 1311', initialMode = Mode1311.Compact }: Component1311Props) {
  const [mode, setMode] = useState<Mode1311>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1311(351, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1311.Compact ? Mode1311.Expanded : Mode1311.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1311.Hidden) return null;

  return (
    <section className={classNames('component-1311', className, mode === Mode1311.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1311.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3934 id={id + '-3934'} depth={depth + 1} onSelect={onSelect} />
        <Component3935 id={id + '-3935'} depth={depth + 1} onSelect={onSelect} />
        <Component3936 id={id + '-3936'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

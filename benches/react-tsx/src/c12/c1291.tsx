import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3874 } from '../c38/c3874';
import { Component3875 } from '../c38/c3875';
import { Component3876 } from '../c38/c3876';

interface Item1291<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1291 { Compact, Expanded, Hidden }

export interface Component1291Props extends BaseProps {
  label?: string;
  initialMode?: Mode1291;
  children?: ReactNode;
}

function computeItems1291(seed: number, size: number): Item1291[] {
  const items: Item1291[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 715) % 997 });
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

export function Component1291({ id, depth, className, onSelect, label = 'Component 1291', initialMode = Mode1291.Compact }: Component1291Props) {
  const [mode, setMode] = useState<Mode1291>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1291(715, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1291.Compact ? Mode1291.Expanded : Mode1291.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1291.Hidden) return null;

  return (
    <section className={classNames('component-1291', className, mode === Mode1291.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1291.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3874 id={id + '-3874'} depth={depth + 1} onSelect={onSelect} />
        <Component3875 id={id + '-3875'} depth={depth + 1} onSelect={onSelect} />
        <Component3876 id={id + '-3876'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

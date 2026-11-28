import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3907 } from '../c39/c3907';
import { Component3908 } from '../c39/c3908';
import { Component3909 } from '../c39/c3909';

interface Item1302<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1302 { Compact, Expanded, Hidden }

export interface Component1302Props extends BaseProps {
  label?: string;
  initialMode?: Mode1302;
  children?: ReactNode;
}

function computeItems1302(seed: number, size: number): Item1302[] {
  const items: Item1302[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 196) % 997 });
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

export function Component1302({ id, depth, className, onSelect, label = 'Component 1302', initialMode = Mode1302.Compact }: Component1302Props) {
  const [mode, setMode] = useState<Mode1302>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1302(196, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1302.Compact ? Mode1302.Expanded : Mode1302.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1302.Hidden) return null;

  return (
    <section className={classNames('component-1302', className, mode === Mode1302.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1302.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3907 id={id + '-3907'} depth={depth + 1} onSelect={onSelect} />
        <Component3908 id={id + '-3908'} depth={depth + 1} onSelect={onSelect} />
        <Component3909 id={id + '-3909'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

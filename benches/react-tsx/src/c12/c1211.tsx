import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3634 } from '../c36/c3634';
import { Component3635 } from '../c36/c3635';
import { Component3636 } from '../c36/c3636';

interface Item1211<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1211 { Compact, Expanded, Hidden }

export interface Component1211Props extends BaseProps {
  label?: string;
  initialMode?: Mode1211;
  children?: ReactNode;
}

function computeItems1211(seed: number, size: number): Item1211[] {
  const items: Item1211[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 441) % 997 });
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

export function Component1211({ id, depth, className, onSelect, label = 'Component 1211', initialMode = Mode1211.Compact }: Component1211Props) {
  const [mode, setMode] = useState<Mode1211>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1211(441, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1211.Compact ? Mode1211.Expanded : Mode1211.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1211.Hidden) return null;

  return (
    <section className={classNames('component-1211', className, mode === Mode1211.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1211.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3634 id={id + '-3634'} depth={depth + 1} onSelect={onSelect} />
        <Component3635 id={id + '-3635'} depth={depth + 1} onSelect={onSelect} />
        <Component3636 id={id + '-3636'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

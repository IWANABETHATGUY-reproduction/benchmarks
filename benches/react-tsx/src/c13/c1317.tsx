import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3952 } from '../c39/c3952';
import { Component3953 } from '../c39/c3953';
import { Component3954 } from '../c39/c3954';

interface Item1317<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1317 { Compact, Expanded, Hidden }

export interface Component1317Props extends BaseProps {
  label?: string;
  initialMode?: Mode1317;
  children?: ReactNode;
}

function computeItems1317(seed: number, size: number): Item1317[] {
  const items: Item1317[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 797) % 997 });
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

export function Component1317({ id, depth, className, onSelect, label = 'Component 1317', initialMode = Mode1317.Compact }: Component1317Props) {
  const [mode, setMode] = useState<Mode1317>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1317(797, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1317.Compact ? Mode1317.Expanded : Mode1317.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1317.Hidden) return null;

  return (
    <section className={classNames('component-1317', className, mode === Mode1317.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1317.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3952 id={id + '-3952'} depth={depth + 1} onSelect={onSelect} />
        <Component3953 id={id + '-3953'} depth={depth + 1} onSelect={onSelect} />
        <Component3954 id={id + '-3954'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

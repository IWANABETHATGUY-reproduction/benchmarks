import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3415 } from '../c34/c3415';
import { Component3416 } from '../c34/c3416';
import { Component3417 } from '../c34/c3417';

interface Item1138<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1138 { Compact, Expanded, Hidden }

export interface Component1138Props extends BaseProps {
  label?: string;
  initialMode?: Mode1138;
  children?: ReactNode;
}

function computeItems1138(seed: number, size: number): Item1138[] {
  const items: Item1138[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 444) % 997 });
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

export function Component1138({ id, depth, className, onSelect, label = 'Component 1138', initialMode = Mode1138.Compact }: Component1138Props) {
  const [mode, setMode] = useState<Mode1138>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1138(444, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1138.Compact ? Mode1138.Expanded : Mode1138.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1138.Hidden) return null;

  return (
    <section className={classNames('component-1138', className, mode === Mode1138.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1138.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3415 id={id + '-3415'} depth={depth + 1} onSelect={onSelect} />
        <Component3416 id={id + '-3416'} depth={depth + 1} onSelect={onSelect} />
        <Component3417 id={id + '-3417'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

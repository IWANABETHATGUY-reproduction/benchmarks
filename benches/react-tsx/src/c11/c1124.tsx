import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3373 } from '../c33/c3373';
import { Component3374 } from '../c33/c3374';
import { Component3375 } from '../c33/c3375';

interface Item1124<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1124 { Compact, Expanded, Hidden }

export interface Component1124Props extends BaseProps {
  label?: string;
  initialMode?: Mode1124;
  children?: ReactNode;
}

function computeItems1124(seed: number, size: number): Item1124[] {
  const items: Item1124[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 347) % 997 });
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

export function Component1124({ id, depth, className, onSelect, label = 'Component 1124', initialMode = Mode1124.Compact }: Component1124Props) {
  const [mode, setMode] = useState<Mode1124>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1124(347, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1124.Compact ? Mode1124.Expanded : Mode1124.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1124.Hidden) return null;

  return (
    <section className={classNames('component-1124', className, mode === Mode1124.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1124.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3373 id={id + '-3373'} depth={depth + 1} onSelect={onSelect} />
        <Component3374 id={id + '-3374'} depth={depth + 1} onSelect={onSelect} />
        <Component3375 id={id + '-3375'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

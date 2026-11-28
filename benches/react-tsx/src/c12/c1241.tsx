import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3724 } from '../c37/c3724';
import { Component3725 } from '../c37/c3725';
import { Component3726 } from '../c37/c3726';

interface Item1241<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1241 { Compact, Expanded, Hidden }

export interface Component1241Props extends BaseProps {
  label?: string;
  initialMode?: Mode1241;
  children?: ReactNode;
}

function computeItems1241(seed: number, size: number): Item1241[] {
  const items: Item1241[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 812) % 997 });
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

export function Component1241({ id, depth, className, onSelect, label = 'Component 1241', initialMode = Mode1241.Compact }: Component1241Props) {
  const [mode, setMode] = useState<Mode1241>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1241(812, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1241.Compact ? Mode1241.Expanded : Mode1241.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1241.Hidden) return null;

  return (
    <section className={classNames('component-1241', className, mode === Mode1241.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1241.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3724 id={id + '-3724'} depth={depth + 1} onSelect={onSelect} />
        <Component3725 id={id + '-3725'} depth={depth + 1} onSelect={onSelect} />
        <Component3726 id={id + '-3726'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3832 } from '../c38/c3832';
import { Component3833 } from '../c38/c3833';
import { Component3834 } from '../c38/c3834';

interface Item1277<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1277 { Compact, Expanded, Hidden }

export interface Component1277Props extends BaseProps {
  label?: string;
  initialMode?: Mode1277;
  children?: ReactNode;
}

function computeItems1277(seed: number, size: number): Item1277[] {
  const items: Item1277[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 949) % 997 });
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

export function Component1277({ id, depth, className, onSelect, label = 'Component 1277', initialMode = Mode1277.Compact }: Component1277Props) {
  const [mode, setMode] = useState<Mode1277>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1277(949, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1277.Compact ? Mode1277.Expanded : Mode1277.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1277.Hidden) return null;

  return (
    <section className={classNames('component-1277', className, mode === Mode1277.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1277.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3832 id={id + '-3832'} depth={depth + 1} onSelect={onSelect} />
        <Component3833 id={id + '-3833'} depth={depth + 1} onSelect={onSelect} />
        <Component3834 id={id + '-3834'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

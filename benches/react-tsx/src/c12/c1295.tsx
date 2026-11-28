import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3886 } from '../c38/c3886';
import { Component3887 } from '../c38/c3887';
import { Component3888 } from '../c38/c3888';

interface Item1295<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1295 { Compact, Expanded, Hidden }

export interface Component1295Props extends BaseProps {
  label?: string;
  initialMode?: Mode1295;
  children?: ReactNode;
}

function computeItems1295(seed: number, size: number): Item1295[] {
  const items: Item1295[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 469) % 997 });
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

export function Component1295({ id, depth, className, onSelect, label = 'Component 1295', initialMode = Mode1295.Compact }: Component1295Props) {
  const [mode, setMode] = useState<Mode1295>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1295(469, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1295.Compact ? Mode1295.Expanded : Mode1295.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1295.Hidden) return null;

  return (
    <section className={classNames('component-1295', className, mode === Mode1295.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1295.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3886 id={id + '-3886'} depth={depth + 1} onSelect={onSelect} />
        <Component3887 id={id + '-3887'} depth={depth + 1} onSelect={onSelect} />
        <Component3888 id={id + '-3888'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

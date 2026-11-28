import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3361 } from '../c33/c3361';
import { Component3362 } from '../c33/c3362';
import { Component3363 } from '../c33/c3363';

interface Item1120<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1120 { Compact, Expanded, Hidden }

export interface Component1120Props extends BaseProps {
  label?: string;
  initialMode?: Mode1120;
  children?: ReactNode;
}

function computeItems1120(seed: number, size: number): Item1120[] {
  const items: Item1120[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 752) % 997 });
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

export function Component1120({ id, depth, className, onSelect, label = 'Component 1120', initialMode = Mode1120.Compact }: Component1120Props) {
  const [mode, setMode] = useState<Mode1120>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1120(752, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1120.Compact ? Mode1120.Expanded : Mode1120.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1120.Hidden) return null;

  return (
    <section className={classNames('component-1120', className, mode === Mode1120.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1120.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3361 id={id + '-3361'} depth={depth + 1} onSelect={onSelect} />
        <Component3362 id={id + '-3362'} depth={depth + 1} onSelect={onSelect} />
        <Component3363 id={id + '-3363'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

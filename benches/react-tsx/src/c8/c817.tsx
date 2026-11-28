import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2452 } from '../c24/c2452';
import { Component2453 } from '../c24/c2453';
import { Component2454 } from '../c24/c2454';

interface Item817<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode817 { Compact, Expanded, Hidden }

export interface Component817Props extends BaseProps {
  label?: string;
  initialMode?: Mode817;
  children?: ReactNode;
}

function computeItems817(seed: number, size: number): Item817[] {
  const items: Item817[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 790) % 997 });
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

export function Component817({ id, depth, className, onSelect, label = 'Component 817', initialMode = Mode817.Compact }: Component817Props) {
  const [mode, setMode] = useState<Mode817>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems817(790, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode817.Compact ? Mode817.Expanded : Mode817.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode817.Hidden) return null;

  return (
    <section className={classNames('component-817', className, mode === Mode817.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode817.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2452 id={id + '-2452'} depth={depth + 1} onSelect={onSelect} />
        <Component2453 id={id + '-2453'} depth={depth + 1} onSelect={onSelect} />
        <Component2454 id={id + '-2454'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

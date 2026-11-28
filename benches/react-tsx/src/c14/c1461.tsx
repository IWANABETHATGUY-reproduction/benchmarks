import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4384 } from '../c43/c4384';
import { Component4385 } from '../c43/c4385';
import { Component4386 } from '../c43/c4386';

interface Item1461<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1461 { Compact, Expanded, Hidden }

export interface Component1461Props extends BaseProps {
  label?: string;
  initialMode?: Mode1461;
  children?: ReactNode;
}

function computeItems1461(seed: number, size: number): Item1461[] {
  const items: Item1461[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 324) % 997 });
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

export function Component1461({ id, depth, className, onSelect, label = 'Component 1461', initialMode = Mode1461.Compact }: Component1461Props) {
  const [mode, setMode] = useState<Mode1461>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1461(324, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1461.Compact ? Mode1461.Expanded : Mode1461.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1461.Hidden) return null;

  return (
    <section className={classNames('component-1461', className, mode === Mode1461.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1461.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4384 id={id + '-4384'} depth={depth + 1} onSelect={onSelect} />
        <Component4385 id={id + '-4385'} depth={depth + 1} onSelect={onSelect} />
        <Component4386 id={id + '-4386'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

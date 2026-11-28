import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4834 } from '../c48/c4834';
import { Component4835 } from '../c48/c4835';
import { Component4836 } from '../c48/c4836';

interface Item1611<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1611 { Compact, Expanded, Hidden }

export interface Component1611Props extends BaseProps {
  label?: string;
  initialMode?: Mode1611;
  children?: ReactNode;
}

function computeItems1611(seed: number, size: number): Item1611[] {
  const items: Item1611[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 831) % 997 });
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

export function Component1611({ id, depth, className, onSelect, label = 'Component 1611', initialMode = Mode1611.Compact }: Component1611Props) {
  const [mode, setMode] = useState<Mode1611>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1611(831, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1611.Compact ? Mode1611.Expanded : Mode1611.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1611.Hidden) return null;

  return (
    <section className={classNames('component-1611', className, mode === Mode1611.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1611.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4834 id={id + '-4834'} depth={depth + 1} onSelect={onSelect} />
        <Component4835 id={id + '-4835'} depth={depth + 1} onSelect={onSelect} />
        <Component4836 id={id + '-4836'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

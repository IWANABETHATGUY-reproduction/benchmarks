import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3799 } from '../c37/c3799';
import { Component3800 } from '../c38/c3800';
import { Component3801 } from '../c38/c3801';

interface Item1266<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1266 { Compact, Expanded, Hidden }

export interface Component1266Props extends BaseProps {
  label?: string;
  initialMode?: Mode1266;
  children?: ReactNode;
}

function computeItems1266(seed: number, size: number): Item1266[] {
  const items: Item1266[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 865) % 997 });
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

export function Component1266({ id, depth, className, onSelect, label = 'Component 1266', initialMode = Mode1266.Compact }: Component1266Props) {
  const [mode, setMode] = useState<Mode1266>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1266(865, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1266.Compact ? Mode1266.Expanded : Mode1266.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1266.Hidden) return null;

  return (
    <section className={classNames('component-1266', className, mode === Mode1266.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1266.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3799 id={id + '-3799'} depth={depth + 1} onSelect={onSelect} />
        <Component3800 id={id + '-3800'} depth={depth + 1} onSelect={onSelect} />
        <Component3801 id={id + '-3801'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3454 } from '../c34/c3454';
import { Component3455 } from '../c34/c3455';
import { Component3456 } from '../c34/c3456';

interface Item1151<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1151 { Compact, Expanded, Hidden }

export interface Component1151Props extends BaseProps {
  label?: string;
  initialMode?: Mode1151;
  children?: ReactNode;
}

function computeItems1151(seed: number, size: number): Item1151[] {
  const items: Item1151[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 167) % 997 });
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

export function Component1151({ id, depth, className, onSelect, label = 'Component 1151', initialMode = Mode1151.Compact }: Component1151Props) {
  const [mode, setMode] = useState<Mode1151>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1151(167, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1151.Compact ? Mode1151.Expanded : Mode1151.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1151.Hidden) return null;

  return (
    <section className={classNames('component-1151', className, mode === Mode1151.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1151.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3454 id={id + '-3454'} depth={depth + 1} onSelect={onSelect} />
        <Component3455 id={id + '-3455'} depth={depth + 1} onSelect={onSelect} />
        <Component3456 id={id + '-3456'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3889 } from '../c38/c3889';
import { Component3890 } from '../c38/c3890';
import { Component3891 } from '../c38/c3891';

interface Item1296<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1296 { Compact, Expanded, Hidden }

export interface Component1296Props extends BaseProps {
  label?: string;
  initialMode?: Mode1296;
  children?: ReactNode;
}

function computeItems1296(seed: number, size: number): Item1296[] {
  const items: Item1296[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 29) % 997 });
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

export function Component1296({ id, depth, className, onSelect, label = 'Component 1296', initialMode = Mode1296.Compact }: Component1296Props) {
  const [mode, setMode] = useState<Mode1296>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1296(29, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1296.Compact ? Mode1296.Expanded : Mode1296.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1296.Hidden) return null;

  return (
    <section className={classNames('component-1296', className, mode === Mode1296.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1296.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3889 id={id + '-3889'} depth={depth + 1} onSelect={onSelect} />
        <Component3890 id={id + '-3890'} depth={depth + 1} onSelect={onSelect} />
        <Component3891 id={id + '-3891'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

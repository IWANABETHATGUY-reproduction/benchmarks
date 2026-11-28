import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3316 } from '../c33/c3316';
import { Component3317 } from '../c33/c3317';
import { Component3318 } from '../c33/c3318';

interface Item1105<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1105 { Compact, Expanded, Hidden }

export interface Component1105Props extends BaseProps {
  label?: string;
  initialMode?: Mode1105;
  children?: ReactNode;
}

function computeItems1105(seed: number, size: number): Item1105[] {
  const items: Item1105[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 609) % 997 });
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

export function Component1105({ id, depth, className, onSelect, label = 'Component 1105', initialMode = Mode1105.Compact }: Component1105Props) {
  const [mode, setMode] = useState<Mode1105>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1105(609, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1105.Compact ? Mode1105.Expanded : Mode1105.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1105.Hidden) return null;

  return (
    <section className={classNames('component-1105', className, mode === Mode1105.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1105.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3316 id={id + '-3316'} depth={depth + 1} onSelect={onSelect} />
        <Component3317 id={id + '-3317'} depth={depth + 1} onSelect={onSelect} />
        <Component3318 id={id + '-3318'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

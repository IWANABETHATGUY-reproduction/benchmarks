import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3418 } from '../c34/c3418';
import { Component3419 } from '../c34/c3419';
import { Component3420 } from '../c34/c3420';

interface Item1139<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1139 { Compact, Expanded, Hidden }

export interface Component1139Props extends BaseProps {
  label?: string;
  initialMode?: Mode1139;
  children?: ReactNode;
}

function computeItems1139(seed: number, size: number): Item1139[] {
  const items: Item1139[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 252) % 997 });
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

export function Component1139({ id, depth, className, onSelect, label = 'Component 1139', initialMode = Mode1139.Compact }: Component1139Props) {
  const [mode, setMode] = useState<Mode1139>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1139(252, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1139.Compact ? Mode1139.Expanded : Mode1139.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1139.Hidden) return null;

  return (
    <section className={classNames('component-1139', className, mode === Mode1139.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1139.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3418 id={id + '-3418'} depth={depth + 1} onSelect={onSelect} />
        <Component3419 id={id + '-3419'} depth={depth + 1} onSelect={onSelect} />
        <Component3420 id={id + '-3420'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

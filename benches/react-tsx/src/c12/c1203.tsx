import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3610 } from '../c36/c3610';
import { Component3611 } from '../c36/c3611';
import { Component3612 } from '../c36/c3612';

interface Item1203<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1203 { Compact, Expanded, Hidden }

export interface Component1203Props extends BaseProps {
  label?: string;
  initialMode?: Mode1203;
  children?: ReactNode;
}

function computeItems1203(seed: number, size: number): Item1203[] {
  const items: Item1203[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 708) % 997 });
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

export function Component1203({ id, depth, className, onSelect, label = 'Component 1203', initialMode = Mode1203.Compact }: Component1203Props) {
  const [mode, setMode] = useState<Mode1203>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1203(708, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1203.Compact ? Mode1203.Expanded : Mode1203.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1203.Hidden) return null;

  return (
    <section className={classNames('component-1203', className, mode === Mode1203.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1203.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3610 id={id + '-3610'} depth={depth + 1} onSelect={onSelect} />
        <Component3611 id={id + '-3611'} depth={depth + 1} onSelect={onSelect} />
        <Component3612 id={id + '-3612'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

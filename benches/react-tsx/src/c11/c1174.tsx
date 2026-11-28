import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3523 } from '../c35/c3523';
import { Component3524 } from '../c35/c3524';
import { Component3525 } from '../c35/c3525';

interface Item1174<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1174 { Compact, Expanded, Hidden }

export interface Component1174Props extends BaseProps {
  label?: string;
  initialMode?: Mode1174;
  children?: ReactNode;
}

function computeItems1174(seed: number, size: number): Item1174[] {
  const items: Item1174[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 853) % 997 });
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

export function Component1174({ id, depth, className, onSelect, label = 'Component 1174', initialMode = Mode1174.Compact }: Component1174Props) {
  const [mode, setMode] = useState<Mode1174>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1174(853, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1174.Compact ? Mode1174.Expanded : Mode1174.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1174.Hidden) return null;

  return (
    <section className={classNames('component-1174', className, mode === Mode1174.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1174.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3523 id={id + '-3523'} depth={depth + 1} onSelect={onSelect} />
        <Component3524 id={id + '-3524'} depth={depth + 1} onSelect={onSelect} />
        <Component3525 id={id + '-3525'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

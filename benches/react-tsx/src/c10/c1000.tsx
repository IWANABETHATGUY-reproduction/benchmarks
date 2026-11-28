import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3001 } from '../c30/c3001';
import { Component3002 } from '../c30/c3002';
import { Component3003 } from '../c30/c3003';

interface Item1000<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1000 { Compact, Expanded, Hidden }

export interface Component1000Props extends BaseProps {
  label?: string;
  initialMode?: Mode1000;
  children?: ReactNode;
}

function computeItems1000(seed: number, size: number): Item1000[] {
  const items: Item1000[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 228) % 997 });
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

export function Component1000({ id, depth, className, onSelect, label = 'Component 1000', initialMode = Mode1000.Compact }: Component1000Props) {
  const [mode, setMode] = useState<Mode1000>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1000(228, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1000.Compact ? Mode1000.Expanded : Mode1000.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1000.Hidden) return null;

  return (
    <section className={classNames('component-1000', className, mode === Mode1000.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1000.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3001 id={id + '-3001'} depth={depth + 1} onSelect={onSelect} />
        <Component3002 id={id + '-3002'} depth={depth + 1} onSelect={onSelect} />
        <Component3003 id={id + '-3003'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

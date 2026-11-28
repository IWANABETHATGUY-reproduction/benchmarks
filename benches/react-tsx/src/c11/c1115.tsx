import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3346 } from '../c33/c3346';
import { Component3347 } from '../c33/c3347';
import { Component3348 } from '../c33/c3348';

interface Item1115<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1115 { Compact, Expanded, Hidden }

export interface Component1115Props extends BaseProps {
  label?: string;
  initialMode?: Mode1115;
  children?: ReactNode;
}

function computeItems1115(seed: number, size: number): Item1115[] {
  const items: Item1115[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 577) % 997 });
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

export function Component1115({ id, depth, className, onSelect, label = 'Component 1115', initialMode = Mode1115.Compact }: Component1115Props) {
  const [mode, setMode] = useState<Mode1115>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1115(577, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1115.Compact ? Mode1115.Expanded : Mode1115.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1115.Hidden) return null;

  return (
    <section className={classNames('component-1115', className, mode === Mode1115.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1115.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3346 id={id + '-3346'} depth={depth + 1} onSelect={onSelect} />
        <Component3347 id={id + '-3347'} depth={depth + 1} onSelect={onSelect} />
        <Component3348 id={id + '-3348'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

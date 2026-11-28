import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3283 } from '../c32/c3283';
import { Component3284 } from '../c32/c3284';
import { Component3285 } from '../c32/c3285';

interface Item1094<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1094 { Compact, Expanded, Hidden }

export interface Component1094Props extends BaseProps {
  label?: string;
  initialMode?: Mode1094;
  children?: ReactNode;
}

function computeItems1094(seed: number, size: number): Item1094[] {
  const items: Item1094[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 837) % 997 });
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

export function Component1094({ id, depth, className, onSelect, label = 'Component 1094', initialMode = Mode1094.Compact }: Component1094Props) {
  const [mode, setMode] = useState<Mode1094>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1094(837, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1094.Compact ? Mode1094.Expanded : Mode1094.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1094.Hidden) return null;

  return (
    <section className={classNames('component-1094', className, mode === Mode1094.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1094.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3283 id={id + '-3283'} depth={depth + 1} onSelect={onSelect} />
        <Component3284 id={id + '-3284'} depth={depth + 1} onSelect={onSelect} />
        <Component3285 id={id + '-3285'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

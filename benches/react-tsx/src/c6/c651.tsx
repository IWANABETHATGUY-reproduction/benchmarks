import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1954 } from '../c19/c1954';
import { Component1955 } from '../c19/c1955';
import { Component1956 } from '../c19/c1956';

interface Item651<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode651 { Compact, Expanded, Hidden }

export interface Component651Props extends BaseProps {
  label?: string;
  initialMode?: Mode651;
  children?: ReactNode;
}

function computeItems651(seed: number, size: number): Item651[] {
  const items: Item651[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 420) % 997 });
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

export function Component651({ id, depth, className, onSelect, label = 'Component 651', initialMode = Mode651.Compact }: Component651Props) {
  const [mode, setMode] = useState<Mode651>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems651(420, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode651.Compact ? Mode651.Expanded : Mode651.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode651.Hidden) return null;

  return (
    <section className={classNames('component-651', className, mode === Mode651.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode651.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1954 id={id + '-1954'} depth={depth + 1} onSelect={onSelect} />
        <Component1955 id={id + '-1955'} depth={depth + 1} onSelect={onSelect} />
        <Component1956 id={id + '-1956'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

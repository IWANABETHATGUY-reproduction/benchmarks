import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1498 } from '../c14/c1498';
import { Component1499 } from '../c14/c1499';
import { Component1500 } from '../c15/c1500';

interface Item499<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode499 { Compact, Expanded, Hidden }

export interface Component499Props extends BaseProps {
  label?: string;
  initialMode?: Mode499;
  children?: ReactNode;
}

function computeItems499(seed: number, size: number): Item499[] {
  const items: Item499[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 333) % 997 });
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

export function Component499({ id, depth, className, onSelect, label = 'Component 499', initialMode = Mode499.Compact }: Component499Props) {
  const [mode, setMode] = useState<Mode499>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems499(333, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode499.Compact ? Mode499.Expanded : Mode499.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode499.Hidden) return null;

  return (
    <section className={classNames('component-499', className, mode === Mode499.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode499.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1498 id={id + '-1498'} depth={depth + 1} onSelect={onSelect} />
        <Component1499 id={id + '-1499'} depth={depth + 1} onSelect={onSelect} />
        <Component1500 id={id + '-1500'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

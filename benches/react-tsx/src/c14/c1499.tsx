import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4498 } from '../c44/c4498';
import { Component4499 } from '../c44/c4499';
import { Component4500 } from '../c45/c4500';

interface Item1499<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1499 { Compact, Expanded, Hidden }

export interface Component1499Props extends BaseProps {
  label?: string;
  initialMode?: Mode1499;
  children?: ReactNode;
}

function computeItems1499(seed: number, size: number): Item1499[] {
  const items: Item1499[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 902) % 997 });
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

export function Component1499({ id, depth, className, onSelect, label = 'Component 1499', initialMode = Mode1499.Compact }: Component1499Props) {
  const [mode, setMode] = useState<Mode1499>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1499(902, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1499.Compact ? Mode1499.Expanded : Mode1499.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1499.Hidden) return null;

  return (
    <section className={classNames('component-1499', className, mode === Mode1499.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1499.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4498 id={id + '-4498'} depth={depth + 1} onSelect={onSelect} />
        <Component4499 id={id + '-4499'} depth={depth + 1} onSelect={onSelect} />
        <Component4500 id={id + '-4500'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

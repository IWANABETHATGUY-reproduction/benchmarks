import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4798 } from '../c47/c4798';
import { Component4799 } from '../c47/c4799';
import { Component4800 } from '../c48/c4800';

interface Item1599<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1599 { Compact, Expanded, Hidden }

export interface Component1599Props extends BaseProps {
  label?: string;
  initialMode?: Mode1599;
  children?: ReactNode;
}

function computeItems1599(seed: number, size: number): Item1599[] {
  const items: Item1599[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 518) % 997 });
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

export function Component1599({ id, depth, className, onSelect, label = 'Component 1599', initialMode = Mode1599.Compact }: Component1599Props) {
  const [mode, setMode] = useState<Mode1599>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1599(518, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1599.Compact ? Mode1599.Expanded : Mode1599.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1599.Hidden) return null;

  return (
    <section className={classNames('component-1599', className, mode === Mode1599.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1599.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4798 id={id + '-4798'} depth={depth + 1} onSelect={onSelect} />
        <Component4799 id={id + '-4799'} depth={depth + 1} onSelect={onSelect} />
        <Component4800 id={id + '-4800'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

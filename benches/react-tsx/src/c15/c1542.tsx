import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4627 } from '../c46/c4627';
import { Component4628 } from '../c46/c4628';
import { Component4629 } from '../c46/c4629';

interface Item1542<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1542 { Compact, Expanded, Hidden }

export interface Component1542Props extends BaseProps {
  label?: string;
  initialMode?: Mode1542;
  children?: ReactNode;
}

function computeItems1542(seed: number, size: number): Item1542[] {
  const items: Item1542[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 92) % 997 });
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

export function Component1542({ id, depth, className, onSelect, label = 'Component 1542', initialMode = Mode1542.Compact }: Component1542Props) {
  const [mode, setMode] = useState<Mode1542>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1542(92, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1542.Compact ? Mode1542.Expanded : Mode1542.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1542.Hidden) return null;

  return (
    <section className={classNames('component-1542', className, mode === Mode1542.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1542.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4627 id={id + '-4627'} depth={depth + 1} onSelect={onSelect} />
        <Component4628 id={id + '-4628'} depth={depth + 1} onSelect={onSelect} />
        <Component4629 id={id + '-4629'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

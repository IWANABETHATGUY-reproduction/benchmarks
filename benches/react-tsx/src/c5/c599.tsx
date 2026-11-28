import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1798 } from '../c17/c1798';
import { Component1799 } from '../c17/c1799';
import { Component1800 } from '../c18/c1800';

interface Item599<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode599 { Compact, Expanded, Hidden }

export interface Component599Props extends BaseProps {
  label?: string;
  initialMode?: Mode599;
  children?: ReactNode;
}

function computeItems599(seed: number, size: number): Item599[] {
  const items: Item599[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 468) % 997 });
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

export function Component599({ id, depth, className, onSelect, label = 'Component 599', initialMode = Mode599.Compact }: Component599Props) {
  const [mode, setMode] = useState<Mode599>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems599(468, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode599.Compact ? Mode599.Expanded : Mode599.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode599.Hidden) return null;

  return (
    <section className={classNames('component-599', className, mode === Mode599.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode599.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1798 id={id + '-1798'} depth={depth + 1} onSelect={onSelect} />
        <Component1799 id={id + '-1799'} depth={depth + 1} onSelect={onSelect} />
        <Component1800 id={id + '-1800'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

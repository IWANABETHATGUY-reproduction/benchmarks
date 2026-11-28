import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component739 } from '../c7/c739';
import { Component740 } from '../c7/c740';
import { Component741 } from '../c7/c741';

interface Item246<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode246 { Compact, Expanded, Hidden }

export interface Component246Props extends BaseProps {
  label?: string;
  initialMode?: Mode246;
  children?: ReactNode;
}

function computeItems246(seed: number, size: number): Item246[] {
  const items: Item246[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 496) % 997 });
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

export function Component246({ id, depth, className, onSelect, label = 'Component 246', initialMode = Mode246.Compact }: Component246Props) {
  const [mode, setMode] = useState<Mode246>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems246(496, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode246.Compact ? Mode246.Expanded : Mode246.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode246.Hidden) return null;

  return (
    <section className={classNames('component-246', className, mode === Mode246.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode246.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component739 id={id + '-739'} depth={depth + 1} onSelect={onSelect} />
        <Component740 id={id + '-740'} depth={depth + 1} onSelect={onSelect} />
        <Component741 id={id + '-741'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

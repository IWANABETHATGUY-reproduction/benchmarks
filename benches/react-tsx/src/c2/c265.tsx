import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component796 } from '../c7/c796';
import { Component797 } from '../c7/c797';
import { Component798 } from '../c7/c798';

interface Item265<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode265 { Compact, Expanded, Hidden }

export interface Component265Props extends BaseProps {
  label?: string;
  initialMode?: Mode265;
  children?: ReactNode;
}

function computeItems265(seed: number, size: number): Item265[] {
  const items: Item265[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 598) % 997 });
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

export function Component265({ id, depth, className, onSelect, label = 'Component 265', initialMode = Mode265.Compact }: Component265Props) {
  const [mode, setMode] = useState<Mode265>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems265(598, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode265.Compact ? Mode265.Expanded : Mode265.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode265.Hidden) return null;

  return (
    <section className={classNames('component-265', className, mode === Mode265.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode265.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component796 id={id + '-796'} depth={depth + 1} onSelect={onSelect} />
        <Component797 id={id + '-797'} depth={depth + 1} onSelect={onSelect} />
        <Component798 id={id + '-798'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component367 } from '../c3/c367';
import { Component368 } from '../c3/c368';
import { Component369 } from '../c3/c369';

interface Item122<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode122 { Compact, Expanded, Hidden }

export interface Component122Props extends BaseProps {
  label?: string;
  initialMode?: Mode122;
  children?: ReactNode;
}

function computeItems122(seed: number, size: number): Item122[] {
  const items: Item122[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 220) % 997 });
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

export function Component122({ id, depth, className, onSelect, label = 'Component 122', initialMode = Mode122.Compact }: Component122Props) {
  const [mode, setMode] = useState<Mode122>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems122(220, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode122.Compact ? Mode122.Expanded : Mode122.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode122.Hidden) return null;

  return (
    <section className={classNames('component-122', className, mode === Mode122.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode122.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component367 id={id + '-367'} depth={depth + 1} onSelect={onSelect} />
        <Component368 id={id + '-368'} depth={depth + 1} onSelect={onSelect} />
        <Component369 id={id + '-369'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

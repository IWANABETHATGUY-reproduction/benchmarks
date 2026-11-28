import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2728 } from '../c27/c2728';
import { Component2729 } from '../c27/c2729';
import { Component2730 } from '../c27/c2730';

interface Item909<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode909 { Compact, Expanded, Hidden }

export interface Component909Props extends BaseProps {
  label?: string;
  initialMode?: Mode909;
  children?: ReactNode;
}

function computeItems909(seed: number, size: number): Item909[] {
  const items: Item909[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 977) % 997 });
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

export function Component909({ id, depth, className, onSelect, label = 'Component 909', initialMode = Mode909.Compact }: Component909Props) {
  const [mode, setMode] = useState<Mode909>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems909(977, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode909.Compact ? Mode909.Expanded : Mode909.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode909.Hidden) return null;

  return (
    <section className={classNames('component-909', className, mode === Mode909.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode909.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2728 id={id + '-2728'} depth={depth + 1} onSelect={onSelect} />
        <Component2729 id={id + '-2729'} depth={depth + 1} onSelect={onSelect} />
        <Component2730 id={id + '-2730'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

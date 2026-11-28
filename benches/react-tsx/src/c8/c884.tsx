import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2653 } from '../c26/c2653';
import { Component2654 } from '../c26/c2654';
import { Component2655 } from '../c26/c2655';

interface Item884<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode884 { Compact, Expanded, Hidden }

export interface Component884Props extends BaseProps {
  label?: string;
  initialMode?: Mode884;
  children?: ReactNode;
}

function computeItems884(seed: number, size: number): Item884[] {
  const items: Item884[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 319) % 997 });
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

export function Component884({ id, depth, className, onSelect, label = 'Component 884', initialMode = Mode884.Compact }: Component884Props) {
  const [mode, setMode] = useState<Mode884>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems884(319, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode884.Compact ? Mode884.Expanded : Mode884.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode884.Hidden) return null;

  return (
    <section className={classNames('component-884', className, mode === Mode884.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode884.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2653 id={id + '-2653'} depth={depth + 1} onSelect={onSelect} />
        <Component2654 id={id + '-2654'} depth={depth + 1} onSelect={onSelect} />
        <Component2655 id={id + '-2655'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

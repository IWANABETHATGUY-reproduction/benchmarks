import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2296 } from '../c22/c2296';
import { Component2297 } from '../c22/c2297';
import { Component2298 } from '../c22/c2298';

interface Item765<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode765 { Compact, Expanded, Hidden }

export interface Component765Props extends BaseProps {
  label?: string;
  initialMode?: Mode765;
  children?: ReactNode;
}

function computeItems765(seed: number, size: number): Item765[] {
  const items: Item765[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 749) % 997 });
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

export function Component765({ id, depth, className, onSelect, label = 'Component 765', initialMode = Mode765.Compact }: Component765Props) {
  const [mode, setMode] = useState<Mode765>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems765(749, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode765.Compact ? Mode765.Expanded : Mode765.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode765.Hidden) return null;

  return (
    <section className={classNames('component-765', className, mode === Mode765.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode765.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2296 id={id + '-2296'} depth={depth + 1} onSelect={onSelect} />
        <Component2297 id={id + '-2297'} depth={depth + 1} onSelect={onSelect} />
        <Component2298 id={id + '-2298'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

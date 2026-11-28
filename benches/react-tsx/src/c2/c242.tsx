import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component727 } from '../c7/c727';
import { Component728 } from '../c7/c728';
import { Component729 } from '../c7/c729';

interface Item242<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode242 { Compact, Expanded, Hidden }

export interface Component242Props extends BaseProps {
  label?: string;
  initialMode?: Mode242;
  children?: ReactNode;
}

function computeItems242(seed: number, size: number): Item242[] {
  const items: Item242[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 506) % 997 });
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

export function Component242({ id, depth, className, onSelect, label = 'Component 242', initialMode = Mode242.Compact }: Component242Props) {
  const [mode, setMode] = useState<Mode242>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems242(506, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode242.Compact ? Mode242.Expanded : Mode242.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode242.Hidden) return null;

  return (
    <section className={classNames('component-242', className, mode === Mode242.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode242.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component727 id={id + '-727'} depth={depth + 1} onSelect={onSelect} />
        <Component728 id={id + '-728'} depth={depth + 1} onSelect={onSelect} />
        <Component729 id={id + '-729'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

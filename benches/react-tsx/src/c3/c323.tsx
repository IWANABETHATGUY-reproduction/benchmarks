import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component970 } from '../c9/c970';
import { Component971 } from '../c9/c971';
import { Component972 } from '../c9/c972';

interface Item323<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode323 { Compact, Expanded, Hidden }

export interface Component323Props extends BaseProps {
  label?: string;
  initialMode?: Mode323;
  children?: ReactNode;
}

function computeItems323(seed: number, size: number): Item323[] {
  const items: Item323[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 53) % 997 });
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

export function Component323({ id, depth, className, onSelect, label = 'Component 323', initialMode = Mode323.Compact }: Component323Props) {
  const [mode, setMode] = useState<Mode323>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems323(53, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode323.Compact ? Mode323.Expanded : Mode323.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode323.Hidden) return null;

  return (
    <section className={classNames('component-323', className, mode === Mode323.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode323.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component970 id={id + '-970'} depth={depth + 1} onSelect={onSelect} />
        <Component971 id={id + '-971'} depth={depth + 1} onSelect={onSelect} />
        <Component972 id={id + '-972'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

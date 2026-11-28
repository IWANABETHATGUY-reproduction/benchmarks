import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2197 } from '../c21/c2197';
import { Component2198 } from '../c21/c2198';
import { Component2199 } from '../c21/c2199';

interface Item732<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode732 { Compact, Expanded, Hidden }

export interface Component732Props extends BaseProps {
  label?: string;
  initialMode?: Mode732;
  children?: ReactNode;
}

function computeItems732(seed: number, size: number): Item732[] {
  const items: Item732[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 303) % 997 });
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

export function Component732({ id, depth, className, onSelect, label = 'Component 732', initialMode = Mode732.Compact }: Component732Props) {
  const [mode, setMode] = useState<Mode732>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems732(303, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode732.Compact ? Mode732.Expanded : Mode732.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode732.Hidden) return null;

  return (
    <section className={classNames('component-732', className, mode === Mode732.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode732.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2197 id={id + '-2197'} depth={depth + 1} onSelect={onSelect} />
        <Component2198 id={id + '-2198'} depth={depth + 1} onSelect={onSelect} />
        <Component2199 id={id + '-2199'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

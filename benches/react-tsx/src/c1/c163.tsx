import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component490 } from '../c4/c490';
import { Component491 } from '../c4/c491';
import { Component492 } from '../c4/c492';

interface Item163<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode163 { Compact, Expanded, Hidden }

export interface Component163Props extends BaseProps {
  label?: string;
  initialMode?: Mode163;
  children?: ReactNode;
}

function computeItems163(seed: number, size: number): Item163[] {
  const items: Item163[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 645) % 997 });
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

export function Component163({ id, depth, className, onSelect, label = 'Component 163', initialMode = Mode163.Compact }: Component163Props) {
  const [mode, setMode] = useState<Mode163>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems163(645, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode163.Compact ? Mode163.Expanded : Mode163.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode163.Hidden) return null;

  return (
    <section className={classNames('component-163', className, mode === Mode163.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode163.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component490 id={id + '-490'} depth={depth + 1} onSelect={onSelect} />
        <Component491 id={id + '-491'} depth={depth + 1} onSelect={onSelect} />
        <Component492 id={id + '-492'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1663 } from '../c16/c1663';
import { Component1664 } from '../c16/c1664';
import { Component1665 } from '../c16/c1665';

interface Item554<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode554 { Compact, Expanded, Hidden }

export interface Component554Props extends BaseProps {
  label?: string;
  initialMode?: Mode554;
  children?: ReactNode;
}

function computeItems554(seed: number, size: number): Item554[] {
  const items: Item554[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 556) % 997 });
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

export function Component554({ id, depth, className, onSelect, label = 'Component 554', initialMode = Mode554.Compact }: Component554Props) {
  const [mode, setMode] = useState<Mode554>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems554(556, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode554.Compact ? Mode554.Expanded : Mode554.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode554.Hidden) return null;

  return (
    <section className={classNames('component-554', className, mode === Mode554.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode554.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1663 id={id + '-1663'} depth={depth + 1} onSelect={onSelect} />
        <Component1664 id={id + '-1664'} depth={depth + 1} onSelect={onSelect} />
        <Component1665 id={id + '-1665'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

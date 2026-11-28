import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1834 } from '../c18/c1834';
import { Component1835 } from '../c18/c1835';
import { Component1836 } from '../c18/c1836';

interface Item611<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode611 { Compact, Expanded, Hidden }

export interface Component611Props extends BaseProps {
  label?: string;
  initialMode?: Mode611;
  children?: ReactNode;
}

function computeItems611(seed: number, size: number): Item611[] {
  const items: Item611[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 140) % 997 });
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

export function Component611({ id, depth, className, onSelect, label = 'Component 611', initialMode = Mode611.Compact }: Component611Props) {
  const [mode, setMode] = useState<Mode611>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems611(140, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode611.Compact ? Mode611.Expanded : Mode611.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode611.Hidden) return null;

  return (
    <section className={classNames('component-611', className, mode === Mode611.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode611.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1834 id={id + '-1834'} depth={depth + 1} onSelect={onSelect} />
        <Component1835 id={id + '-1835'} depth={depth + 1} onSelect={onSelect} />
        <Component1836 id={id + '-1836'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

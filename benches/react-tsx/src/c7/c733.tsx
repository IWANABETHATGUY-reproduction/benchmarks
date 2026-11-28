import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2200 } from '../c22/c2200';
import { Component2201 } from '../c22/c2201';
import { Component2202 } from '../c22/c2202';

interface Item733<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode733 { Compact, Expanded, Hidden }

export interface Component733Props extends BaseProps {
  label?: string;
  initialMode?: Mode733;
  children?: ReactNode;
}

function computeItems733(seed: number, size: number): Item733[] {
  const items: Item733[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 673) % 997 });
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

export function Component733({ id, depth, className, onSelect, label = 'Component 733', initialMode = Mode733.Compact }: Component733Props) {
  const [mode, setMode] = useState<Mode733>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems733(673, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode733.Compact ? Mode733.Expanded : Mode733.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode733.Hidden) return null;

  return (
    <section className={classNames('component-733', className, mode === Mode733.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode733.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2200 id={id + '-2200'} depth={depth + 1} onSelect={onSelect} />
        <Component2201 id={id + '-2201'} depth={depth + 1} onSelect={onSelect} />
        <Component2202 id={id + '-2202'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

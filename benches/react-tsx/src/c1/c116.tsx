import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component349 } from '../c3/c349';
import { Component350 } from '../c3/c350';
import { Component351 } from '../c3/c351';

interface Item116<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode116 { Compact, Expanded, Hidden }

export interface Component116Props extends BaseProps {
  label?: string;
  initialMode?: Mode116;
  children?: ReactNode;
}

function computeItems116(seed: number, size: number): Item116[] {
  const items: Item116[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 865) % 997 });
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

export function Component116({ id, depth, className, onSelect, label = 'Component 116', initialMode = Mode116.Compact }: Component116Props) {
  const [mode, setMode] = useState<Mode116>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems116(865, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode116.Compact ? Mode116.Expanded : Mode116.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode116.Hidden) return null;

  return (
    <section className={classNames('component-116', className, mode === Mode116.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode116.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component349 id={id + '-349'} depth={depth + 1} onSelect={onSelect} />
        <Component350 id={id + '-350'} depth={depth + 1} onSelect={onSelect} />
        <Component351 id={id + '-351'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

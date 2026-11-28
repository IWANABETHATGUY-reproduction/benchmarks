import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1918 } from '../c19/c1918';
import { Component1919 } from '../c19/c1919';
import { Component1920 } from '../c19/c1920';

interface Item639<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode639 { Compact, Expanded, Hidden }

export interface Component639Props extends BaseProps {
  label?: string;
  initialMode?: Mode639;
  children?: ReactNode;
}

function computeItems639(seed: number, size: number): Item639[] {
  const items: Item639[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 879) % 997 });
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

export function Component639({ id, depth, className, onSelect, label = 'Component 639', initialMode = Mode639.Compact }: Component639Props) {
  const [mode, setMode] = useState<Mode639>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems639(879, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode639.Compact ? Mode639.Expanded : Mode639.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode639.Hidden) return null;

  return (
    <section className={classNames('component-639', className, mode === Mode639.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode639.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1918 id={id + '-1918'} depth={depth + 1} onSelect={onSelect} />
        <Component1919 id={id + '-1919'} depth={depth + 1} onSelect={onSelect} />
        <Component1920 id={id + '-1920'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

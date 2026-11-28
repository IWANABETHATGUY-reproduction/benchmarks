import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2032 } from '../c20/c2032';
import { Component2033 } from '../c20/c2033';
import { Component2034 } from '../c20/c2034';

interface Item677<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode677 { Compact, Expanded, Hidden }

export interface Component677Props extends BaseProps {
  label?: string;
  initialMode?: Mode677;
  children?: ReactNode;
}

function computeItems677(seed: number, size: number): Item677[] {
  const items: Item677[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 521) % 997 });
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

export function Component677({ id, depth, className, onSelect, label = 'Component 677', initialMode = Mode677.Compact }: Component677Props) {
  const [mode, setMode] = useState<Mode677>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems677(521, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode677.Compact ? Mode677.Expanded : Mode677.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode677.Hidden) return null;

  return (
    <section className={classNames('component-677', className, mode === Mode677.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode677.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2032 id={id + '-2032'} depth={depth + 1} onSelect={onSelect} />
        <Component2033 id={id + '-2033'} depth={depth + 1} onSelect={onSelect} />
        <Component2034 id={id + '-2034'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2974 } from '../c29/c2974';
import { Component2975 } from '../c29/c2975';
import { Component2976 } from '../c29/c2976';

interface Item991<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode991 { Compact, Expanded, Hidden }

export interface Component991Props extends BaseProps {
  label?: string;
  initialMode?: Mode991;
  children?: ReactNode;
}

function computeItems991(seed: number, size: number): Item991[] {
  const items: Item991[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 601) % 997 });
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

export function Component991({ id, depth, className, onSelect, label = 'Component 991', initialMode = Mode991.Compact }: Component991Props) {
  const [mode, setMode] = useState<Mode991>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems991(601, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode991.Compact ? Mode991.Expanded : Mode991.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode991.Hidden) return null;

  return (
    <section className={classNames('component-991', className, mode === Mode991.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode991.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2974 id={id + '-2974'} depth={depth + 1} onSelect={onSelect} />
        <Component2975 id={id + '-2975'} depth={depth + 1} onSelect={onSelect} />
        <Component2976 id={id + '-2976'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

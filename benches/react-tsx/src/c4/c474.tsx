import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1423 } from '../c14/c1423';
import { Component1424 } from '../c14/c1424';
import { Component1425 } from '../c14/c1425';

interface Item474<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode474 { Compact, Expanded, Hidden }

export interface Component474Props extends BaseProps {
  label?: string;
  initialMode?: Mode474;
  children?: ReactNode;
}

function computeItems474(seed: number, size: number): Item474[] {
  const items: Item474[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 289) % 997 });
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

export function Component474({ id, depth, className, onSelect, label = 'Component 474', initialMode = Mode474.Compact }: Component474Props) {
  const [mode, setMode] = useState<Mode474>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems474(289, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode474.Compact ? Mode474.Expanded : Mode474.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode474.Hidden) return null;

  return (
    <section className={classNames('component-474', className, mode === Mode474.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode474.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1423 id={id + '-1423'} depth={depth + 1} onSelect={onSelect} />
        <Component1424 id={id + '-1424'} depth={depth + 1} onSelect={onSelect} />
        <Component1425 id={id + '-1425'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1588 } from '../c15/c1588';
import { Component1589 } from '../c15/c1589';
import { Component1590 } from '../c15/c1590';

interface Item529<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode529 { Compact, Expanded, Hidden }

export interface Component529Props extends BaseProps {
  label?: string;
  initialMode?: Mode529;
  children?: ReactNode;
}

function computeItems529(seed: number, size: number): Item529[] {
  const items: Item529[] = [];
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

export function Component529({ id, depth, className, onSelect, label = 'Component 529', initialMode = Mode529.Compact }: Component529Props) {
  const [mode, setMode] = useState<Mode529>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems529(865, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode529.Compact ? Mode529.Expanded : Mode529.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode529.Hidden) return null;

  return (
    <section className={classNames('component-529', className, mode === Mode529.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode529.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1588 id={id + '-1588'} depth={depth + 1} onSelect={onSelect} />
        <Component1589 id={id + '-1589'} depth={depth + 1} onSelect={onSelect} />
        <Component1590 id={id + '-1590'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

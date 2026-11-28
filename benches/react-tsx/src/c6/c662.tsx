import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1987 } from '../c19/c1987';
import { Component1988 } from '../c19/c1988';
import { Component1989 } from '../c19/c1989';

interface Item662<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode662 { Compact, Expanded, Hidden }

export interface Component662Props extends BaseProps {
  label?: string;
  initialMode?: Mode662;
  children?: ReactNode;
}

function computeItems662(seed: number, size: number): Item662[] {
  const items: Item662[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 780) % 997 });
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

export function Component662({ id, depth, className, onSelect, label = 'Component 662', initialMode = Mode662.Compact }: Component662Props) {
  const [mode, setMode] = useState<Mode662>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems662(780, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode662.Compact ? Mode662.Expanded : Mode662.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode662.Hidden) return null;

  return (
    <section className={classNames('component-662', className, mode === Mode662.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode662.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1987 id={id + '-1987'} depth={depth + 1} onSelect={onSelect} />
        <Component1988 id={id + '-1988'} depth={depth + 1} onSelect={onSelect} />
        <Component1989 id={id + '-1989'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

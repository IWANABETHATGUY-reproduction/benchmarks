import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3649 } from '../c36/c3649';
import { Component3650 } from '../c36/c3650';
import { Component3651 } from '../c36/c3651';

interface Item1216<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1216 { Compact, Expanded, Hidden }

export interface Component1216Props extends BaseProps {
  label?: string;
  initialMode?: Mode1216;
  children?: ReactNode;
}

function computeItems1216(seed: number, size: number): Item1216[] {
  const items: Item1216[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 142) % 997 });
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

export function Component1216({ id, depth, className, onSelect, label = 'Component 1216', initialMode = Mode1216.Compact }: Component1216Props) {
  const [mode, setMode] = useState<Mode1216>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1216(142, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1216.Compact ? Mode1216.Expanded : Mode1216.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1216.Hidden) return null;

  return (
    <section className={classNames('component-1216', className, mode === Mode1216.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1216.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3649 id={id + '-3649'} depth={depth + 1} onSelect={onSelect} />
        <Component3650 id={id + '-3650'} depth={depth + 1} onSelect={onSelect} />
        <Component3651 id={id + '-3651'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

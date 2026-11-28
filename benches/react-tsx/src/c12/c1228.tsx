import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3685 } from '../c36/c3685';
import { Component3686 } from '../c36/c3686';
import { Component3687 } from '../c36/c3687';

interface Item1228<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1228 { Compact, Expanded, Hidden }

export interface Component1228Props extends BaseProps {
  label?: string;
  initialMode?: Mode1228;
  children?: ReactNode;
}

function computeItems1228(seed: number, size: number): Item1228[] {
  const items: Item1228[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 398) % 997 });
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

export function Component1228({ id, depth, className, onSelect, label = 'Component 1228', initialMode = Mode1228.Compact }: Component1228Props) {
  const [mode, setMode] = useState<Mode1228>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1228(398, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1228.Compact ? Mode1228.Expanded : Mode1228.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1228.Hidden) return null;

  return (
    <section className={classNames('component-1228', className, mode === Mode1228.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1228.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3685 id={id + '-3685'} depth={depth + 1} onSelect={onSelect} />
        <Component3686 id={id + '-3686'} depth={depth + 1} onSelect={onSelect} />
        <Component3687 id={id + '-3687'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

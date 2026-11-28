import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4135 } from '../c41/c4135';
import { Component4136 } from '../c41/c4136';
import { Component4137 } from '../c41/c4137';

interface Item1378<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1378 { Compact, Expanded, Hidden }

export interface Component1378Props extends BaseProps {
  label?: string;
  initialMode?: Mode1378;
  children?: ReactNode;
}

function computeItems1378(seed: number, size: number): Item1378[] {
  const items: Item1378[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 0) % 997 });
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

export function Component1378({ id, depth, className, onSelect, label = 'Component 1378', initialMode = Mode1378.Compact }: Component1378Props) {
  const [mode, setMode] = useState<Mode1378>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1378(0, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1378.Compact ? Mode1378.Expanded : Mode1378.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1378.Hidden) return null;

  return (
    <section className={classNames('component-1378', className, mode === Mode1378.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1378.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4135 id={id + '-4135'} depth={depth + 1} onSelect={onSelect} />
        <Component4136 id={id + '-4136'} depth={depth + 1} onSelect={onSelect} />
        <Component4137 id={id + '-4137'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

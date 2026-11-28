import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4897 } from '../c48/c4897';
import { Component4898 } from '../c48/c4898';
import { Component4899 } from '../c48/c4899';

interface Item1632<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1632 { Compact, Expanded, Hidden }

export interface Component1632Props extends BaseProps {
  label?: string;
  initialMode?: Mode1632;
  children?: ReactNode;
}

function computeItems1632(seed: number, size: number): Item1632[] {
  const items: Item1632[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 614) % 997 });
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

export function Component1632({ id, depth, className, onSelect, label = 'Component 1632', initialMode = Mode1632.Compact }: Component1632Props) {
  const [mode, setMode] = useState<Mode1632>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1632(614, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1632.Compact ? Mode1632.Expanded : Mode1632.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1632.Hidden) return null;

  return (
    <section className={classNames('component-1632', className, mode === Mode1632.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1632.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4897 id={id + '-4897'} depth={depth + 1} onSelect={onSelect} />
        <Component4898 id={id + '-4898'} depth={depth + 1} onSelect={onSelect} />
        <Component4899 id={id + '-4899'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

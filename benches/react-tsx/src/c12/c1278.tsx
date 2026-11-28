import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3835 } from '../c38/c3835';
import { Component3836 } from '../c38/c3836';
import { Component3837 } from '../c38/c3837';

interface Item1278<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1278 { Compact, Expanded, Hidden }

export interface Component1278Props extends BaseProps {
  label?: string;
  initialMode?: Mode1278;
  children?: ReactNode;
}

function computeItems1278(seed: number, size: number): Item1278[] {
  const items: Item1278[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 949) % 997 });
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

export function Component1278({ id, depth, className, onSelect, label = 'Component 1278', initialMode = Mode1278.Compact }: Component1278Props) {
  const [mode, setMode] = useState<Mode1278>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1278(949, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1278.Compact ? Mode1278.Expanded : Mode1278.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1278.Hidden) return null;

  return (
    <section className={classNames('component-1278', className, mode === Mode1278.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1278.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3835 id={id + '-3835'} depth={depth + 1} onSelect={onSelect} />
        <Component3836 id={id + '-3836'} depth={depth + 1} onSelect={onSelect} />
        <Component3837 id={id + '-3837'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

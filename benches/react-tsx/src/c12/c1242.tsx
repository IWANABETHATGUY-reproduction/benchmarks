import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3727 } from '../c37/c3727';
import { Component3728 } from '../c37/c3728';
import { Component3729 } from '../c37/c3729';

interface Item1242<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1242 { Compact, Expanded, Hidden }

export interface Component1242Props extends BaseProps {
  label?: string;
  initialMode?: Mode1242;
  children?: ReactNode;
}

function computeItems1242(seed: number, size: number): Item1242[] {
  const items: Item1242[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 482) % 997 });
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

export function Component1242({ id, depth, className, onSelect, label = 'Component 1242', initialMode = Mode1242.Compact }: Component1242Props) {
  const [mode, setMode] = useState<Mode1242>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1242(482, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1242.Compact ? Mode1242.Expanded : Mode1242.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1242.Hidden) return null;

  return (
    <section className={classNames('component-1242', className, mode === Mode1242.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1242.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3727 id={id + '-3727'} depth={depth + 1} onSelect={onSelect} />
        <Component3728 id={id + '-3728'} depth={depth + 1} onSelect={onSelect} />
        <Component3729 id={id + '-3729'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

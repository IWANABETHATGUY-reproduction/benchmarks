import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3580 } from '../c35/c3580';
import { Component3581 } from '../c35/c3581';
import { Component3582 } from '../c35/c3582';

interface Item1193<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1193 { Compact, Expanded, Hidden }

export interface Component1193Props extends BaseProps {
  label?: string;
  initialMode?: Mode1193;
  children?: ReactNode;
}

function computeItems1193(seed: number, size: number): Item1193[] {
  const items: Item1193[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1193({ id, depth, className, onSelect, label = 'Component 1193', initialMode = Mode1193.Compact }: Component1193Props) {
  const [mode, setMode] = useState<Mode1193>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1193(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1193.Compact ? Mode1193.Expanded : Mode1193.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1193.Hidden) return null;

  return (
    <section className={classNames('component-1193', className, mode === Mode1193.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1193.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3580 id={id + '-3580'} depth={depth + 1} onSelect={onSelect} />
        <Component3581 id={id + '-3581'} depth={depth + 1} onSelect={onSelect} />
        <Component3582 id={id + '-3582'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3697 } from '../c36/c3697';
import { Component3698 } from '../c36/c3698';
import { Component3699 } from '../c36/c3699';

interface Item1232<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1232 { Compact, Expanded, Hidden }

export interface Component1232Props extends BaseProps {
  label?: string;
  initialMode?: Mode1232;
  children?: ReactNode;
}

function computeItems1232(seed: number, size: number): Item1232[] {
  const items: Item1232[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 654) % 997 });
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

export function Component1232({ id, depth, className, onSelect, label = 'Component 1232', initialMode = Mode1232.Compact }: Component1232Props) {
  const [mode, setMode] = useState<Mode1232>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1232(654, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1232.Compact ? Mode1232.Expanded : Mode1232.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1232.Hidden) return null;

  return (
    <section className={classNames('component-1232', className, mode === Mode1232.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1232.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3697 id={id + '-3697'} depth={depth + 1} onSelect={onSelect} />
        <Component3698 id={id + '-3698'} depth={depth + 1} onSelect={onSelect} />
        <Component3699 id={id + '-3699'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

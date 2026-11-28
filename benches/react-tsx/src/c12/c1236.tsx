import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3709 } from '../c37/c3709';
import { Component3710 } from '../c37/c3710';
import { Component3711 } from '../c37/c3711';

interface Item1236<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1236 { Compact, Expanded, Hidden }

export interface Component1236Props extends BaseProps {
  label?: string;
  initialMode?: Mode1236;
  children?: ReactNode;
}

function computeItems1236(seed: number, size: number): Item1236[] {
  const items: Item1236[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 957) % 997 });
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

export function Component1236({ id, depth, className, onSelect, label = 'Component 1236', initialMode = Mode1236.Compact }: Component1236Props) {
  const [mode, setMode] = useState<Mode1236>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1236(957, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1236.Compact ? Mode1236.Expanded : Mode1236.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1236.Hidden) return null;

  return (
    <section className={classNames('component-1236', className, mode === Mode1236.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1236.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3709 id={id + '-3709'} depth={depth + 1} onSelect={onSelect} />
        <Component3710 id={id + '-3710'} depth={depth + 1} onSelect={onSelect} />
        <Component3711 id={id + '-3711'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

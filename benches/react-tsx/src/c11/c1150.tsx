import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3451 } from '../c34/c3451';
import { Component3452 } from '../c34/c3452';
import { Component3453 } from '../c34/c3453';

interface Item1150<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1150 { Compact, Expanded, Hidden }

export interface Component1150Props extends BaseProps {
  label?: string;
  initialMode?: Mode1150;
  children?: ReactNode;
}

function computeItems1150(seed: number, size: number): Item1150[] {
  const items: Item1150[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 441) % 997 });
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

export function Component1150({ id, depth, className, onSelect, label = 'Component 1150', initialMode = Mode1150.Compact }: Component1150Props) {
  const [mode, setMode] = useState<Mode1150>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1150(441, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1150.Compact ? Mode1150.Expanded : Mode1150.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1150.Hidden) return null;

  return (
    <section className={classNames('component-1150', className, mode === Mode1150.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1150.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3451 id={id + '-3451'} depth={depth + 1} onSelect={onSelect} />
        <Component3452 id={id + '-3452'} depth={depth + 1} onSelect={onSelect} />
        <Component3453 id={id + '-3453'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4537 } from '../c45/c4537';
import { Component4538 } from '../c45/c4538';
import { Component4539 } from '../c45/c4539';

interface Item1512<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1512 { Compact, Expanded, Hidden }

export interface Component1512Props extends BaseProps {
  label?: string;
  initialMode?: Mode1512;
  children?: ReactNode;
}

function computeItems1512(seed: number, size: number): Item1512[] {
  const items: Item1512[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 1) % 997 });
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

export function Component1512({ id, depth, className, onSelect, label = 'Component 1512', initialMode = Mode1512.Compact }: Component1512Props) {
  const [mode, setMode] = useState<Mode1512>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1512(1, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1512.Compact ? Mode1512.Expanded : Mode1512.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1512.Hidden) return null;

  return (
    <section className={classNames('component-1512', className, mode === Mode1512.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1512.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4537 id={id + '-4537'} depth={depth + 1} onSelect={onSelect} />
        <Component4538 id={id + '-4538'} depth={depth + 1} onSelect={onSelect} />
        <Component4539 id={id + '-4539'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4489 } from '../c44/c4489';
import { Component4490 } from '../c44/c4490';
import { Component4491 } from '../c44/c4491';

interface Item1496<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1496 { Compact, Expanded, Hidden }

export interface Component1496Props extends BaseProps {
  label?: string;
  initialMode?: Mode1496;
  children?: ReactNode;
}

function computeItems1496(seed: number, size: number): Item1496[] {
  const items: Item1496[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 34) % 997 });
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

export function Component1496({ id, depth, className, onSelect, label = 'Component 1496', initialMode = Mode1496.Compact }: Component1496Props) {
  const [mode, setMode] = useState<Mode1496>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1496(34, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1496.Compact ? Mode1496.Expanded : Mode1496.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1496.Hidden) return null;

  return (
    <section className={classNames('component-1496', className, mode === Mode1496.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1496.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4489 id={id + '-4489'} depth={depth + 1} onSelect={onSelect} />
        <Component4490 id={id + '-4490'} depth={depth + 1} onSelect={onSelect} />
        <Component4491 id={id + '-4491'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

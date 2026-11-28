import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4150 } from '../c41/c4150';
import { Component4151 } from '../c41/c4151';
import { Component4152 } from '../c41/c4152';

interface Item1383<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1383 { Compact, Expanded, Hidden }

export interface Component1383Props extends BaseProps {
  label?: string;
  initialMode?: Mode1383;
  children?: ReactNode;
}

function computeItems1383(seed: number, size: number): Item1383[] {
  const items: Item1383[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 630) % 997 });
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

export function Component1383({ id, depth, className, onSelect, label = 'Component 1383', initialMode = Mode1383.Compact }: Component1383Props) {
  const [mode, setMode] = useState<Mode1383>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1383(630, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1383.Compact ? Mode1383.Expanded : Mode1383.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1383.Hidden) return null;

  return (
    <section className={classNames('component-1383', className, mode === Mode1383.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1383.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4150 id={id + '-4150'} depth={depth + 1} onSelect={onSelect} />
        <Component4151 id={id + '-4151'} depth={depth + 1} onSelect={onSelect} />
        <Component4152 id={id + '-4152'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

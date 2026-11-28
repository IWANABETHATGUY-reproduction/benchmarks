import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4375 } from '../c43/c4375';
import { Component4376 } from '../c43/c4376';
import { Component4377 } from '../c43/c4377';

interface Item1458<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1458 { Compact, Expanded, Hidden }

export interface Component1458Props extends BaseProps {
  label?: string;
  initialMode?: Mode1458;
  children?: ReactNode;
}

function computeItems1458(seed: number, size: number): Item1458[] {
  const items: Item1458[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 165) % 997 });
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

export function Component1458({ id, depth, className, onSelect, label = 'Component 1458', initialMode = Mode1458.Compact }: Component1458Props) {
  const [mode, setMode] = useState<Mode1458>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1458(165, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1458.Compact ? Mode1458.Expanded : Mode1458.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1458.Hidden) return null;

  return (
    <section className={classNames('component-1458', className, mode === Mode1458.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1458.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4375 id={id + '-4375'} depth={depth + 1} onSelect={onSelect} />
        <Component4376 id={id + '-4376'} depth={depth + 1} onSelect={onSelect} />
        <Component4377 id={id + '-4377'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

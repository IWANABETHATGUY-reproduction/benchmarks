import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4807 } from '../c48/c4807';
import { Component4808 } from '../c48/c4808';
import { Component4809 } from '../c48/c4809';

interface Item1602<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1602 { Compact, Expanded, Hidden }

export interface Component1602Props extends BaseProps {
  label?: string;
  initialMode?: Mode1602;
  children?: ReactNode;
}

function computeItems1602(seed: number, size: number): Item1602[] {
  const items: Item1602[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 299) % 997 });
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

export function Component1602({ id, depth, className, onSelect, label = 'Component 1602', initialMode = Mode1602.Compact }: Component1602Props) {
  const [mode, setMode] = useState<Mode1602>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1602(299, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1602.Compact ? Mode1602.Expanded : Mode1602.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1602.Hidden) return null;

  return (
    <section className={classNames('component-1602', className, mode === Mode1602.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1602.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4807 id={id + '-4807'} depth={depth + 1} onSelect={onSelect} />
        <Component4808 id={id + '-4808'} depth={depth + 1} onSelect={onSelect} />
        <Component4809 id={id + '-4809'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

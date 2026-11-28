import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4912 } from '../c49/c4912';
import { Component4913 } from '../c49/c4913';
import { Component4914 } from '../c49/c4914';

interface Item1637<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1637 { Compact, Expanded, Hidden }

export interface Component1637Props extends BaseProps {
  label?: string;
  initialMode?: Mode1637;
  children?: ReactNode;
}

function computeItems1637(seed: number, size: number): Item1637[] {
  const items: Item1637[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 334) % 997 });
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

export function Component1637({ id, depth, className, onSelect, label = 'Component 1637', initialMode = Mode1637.Compact }: Component1637Props) {
  const [mode, setMode] = useState<Mode1637>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1637(334, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1637.Compact ? Mode1637.Expanded : Mode1637.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1637.Hidden) return null;

  return (
    <section className={classNames('component-1637', className, mode === Mode1637.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1637.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4912 id={id + '-4912'} depth={depth + 1} onSelect={onSelect} />
        <Component4913 id={id + '-4913'} depth={depth + 1} onSelect={onSelect} />
        <Component4914 id={id + '-4914'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

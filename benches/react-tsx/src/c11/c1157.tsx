import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3472 } from '../c34/c3472';
import { Component3473 } from '../c34/c3473';
import { Component3474 } from '../c34/c3474';

interface Item1157<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1157 { Compact, Expanded, Hidden }

export interface Component1157Props extends BaseProps {
  label?: string;
  initialMode?: Mode1157;
  children?: ReactNode;
}

function computeItems1157(seed: number, size: number): Item1157[] {
  const items: Item1157[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 294) % 997 });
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

export function Component1157({ id, depth, className, onSelect, label = 'Component 1157', initialMode = Mode1157.Compact }: Component1157Props) {
  const [mode, setMode] = useState<Mode1157>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1157(294, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1157.Compact ? Mode1157.Expanded : Mode1157.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1157.Hidden) return null;

  return (
    <section className={classNames('component-1157', className, mode === Mode1157.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1157.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3472 id={id + '-3472'} depth={depth + 1} onSelect={onSelect} />
        <Component3473 id={id + '-3473'} depth={depth + 1} onSelect={onSelect} />
        <Component3474 id={id + '-3474'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

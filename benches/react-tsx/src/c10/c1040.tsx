import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3121 } from '../c31/c3121';
import { Component3122 } from '../c31/c3122';
import { Component3123 } from '../c31/c3123';

interface Item1040<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1040 { Compact, Expanded, Hidden }

export interface Component1040Props extends BaseProps {
  label?: string;
  initialMode?: Mode1040;
  children?: ReactNode;
}

function computeItems1040(seed: number, size: number): Item1040[] {
  const items: Item1040[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 419) % 997 });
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

export function Component1040({ id, depth, className, onSelect, label = 'Component 1040', initialMode = Mode1040.Compact }: Component1040Props) {
  const [mode, setMode] = useState<Mode1040>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1040(419, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1040.Compact ? Mode1040.Expanded : Mode1040.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1040.Hidden) return null;

  return (
    <section className={classNames('component-1040', className, mode === Mode1040.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1040.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3121 id={id + '-3121'} depth={depth + 1} onSelect={onSelect} />
        <Component3122 id={id + '-3122'} depth={depth + 1} onSelect={onSelect} />
        <Component3123 id={id + '-3123'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

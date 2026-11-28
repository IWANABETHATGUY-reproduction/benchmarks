import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4000 } from '../c40/c4000';
import { Component4001 } from '../c40/c4001';
import { Component4002 } from '../c40/c4002';

interface Item1333<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1333 { Compact, Expanded, Hidden }

export interface Component1333Props extends BaseProps {
  label?: string;
  initialMode?: Mode1333;
  children?: ReactNode;
}

function computeItems1333(seed: number, size: number): Item1333[] {
  const items: Item1333[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 407) % 997 });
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

export function Component1333({ id, depth, className, onSelect, label = 'Component 1333', initialMode = Mode1333.Compact }: Component1333Props) {
  const [mode, setMode] = useState<Mode1333>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1333(407, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1333.Compact ? Mode1333.Expanded : Mode1333.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1333.Hidden) return null;

  return (
    <section className={classNames('component-1333', className, mode === Mode1333.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1333.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4000 id={id + '-4000'} depth={depth + 1} onSelect={onSelect} />
        <Component4001 id={id + '-4001'} depth={depth + 1} onSelect={onSelect} />
        <Component4002 id={id + '-4002'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

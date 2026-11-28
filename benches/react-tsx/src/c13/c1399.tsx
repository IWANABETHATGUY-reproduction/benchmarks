import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4198 } from '../c41/c4198';
import { Component4199 } from '../c41/c4199';
import { Component4200 } from '../c42/c4200';

interface Item1399<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1399 { Compact, Expanded, Hidden }

export interface Component1399Props extends BaseProps {
  label?: string;
  initialMode?: Mode1399;
  children?: ReactNode;
}

function computeItems1399(seed: number, size: number): Item1399[] {
  const items: Item1399[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component1399({ id, depth, className, onSelect, label = 'Component 1399', initialMode = Mode1399.Compact }: Component1399Props) {
  const [mode, setMode] = useState<Mode1399>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1399(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1399.Compact ? Mode1399.Expanded : Mode1399.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1399.Hidden) return null;

  return (
    <section className={classNames('component-1399', className, mode === Mode1399.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1399.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4198 id={id + '-4198'} depth={depth + 1} onSelect={onSelect} />
        <Component4199 id={id + '-4199'} depth={depth + 1} onSelect={onSelect} />
        <Component4200 id={id + '-4200'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3598 } from '../c35/c3598';
import { Component3599 } from '../c35/c3599';
import { Component3600 } from '../c36/c3600';

interface Item1199<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1199 { Compact, Expanded, Hidden }

export interface Component1199Props extends BaseProps {
  label?: string;
  initialMode?: Mode1199;
  children?: ReactNode;
}

function computeItems1199(seed: number, size: number): Item1199[] {
  const items: Item1199[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 597) % 997 });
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

export function Component1199({ id, depth, className, onSelect, label = 'Component 1199', initialMode = Mode1199.Compact }: Component1199Props) {
  const [mode, setMode] = useState<Mode1199>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1199(597, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1199.Compact ? Mode1199.Expanded : Mode1199.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1199.Hidden) return null;

  return (
    <section className={classNames('component-1199', className, mode === Mode1199.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1199.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3598 id={id + '-3598'} depth={depth + 1} onSelect={onSelect} />
        <Component3599 id={id + '-3599'} depth={depth + 1} onSelect={onSelect} />
        <Component3600 id={id + '-3600'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

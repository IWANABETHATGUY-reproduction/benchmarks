import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4702 } from '../c47/c4702';
import { Component4703 } from '../c47/c4703';
import { Component4704 } from '../c47/c4704';

interface Item1567<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1567 { Compact, Expanded, Hidden }

export interface Component1567Props extends BaseProps {
  label?: string;
  initialMode?: Mode1567;
  children?: ReactNode;
}

function computeItems1567(seed: number, size: number): Item1567[] {
  const items: Item1567[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 81) % 997 });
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

export function Component1567({ id, depth, className, onSelect, label = 'Component 1567', initialMode = Mode1567.Compact }: Component1567Props) {
  const [mode, setMode] = useState<Mode1567>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1567(81, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1567.Compact ? Mode1567.Expanded : Mode1567.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1567.Hidden) return null;

  return (
    <section className={classNames('component-1567', className, mode === Mode1567.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1567.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4702 id={id + '-4702'} depth={depth + 1} onSelect={onSelect} />
        <Component4703 id={id + '-4703'} depth={depth + 1} onSelect={onSelect} />
        <Component4704 id={id + '-4704'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4732 } from '../c47/c4732';
import { Component4733 } from '../c47/c4733';
import { Component4734 } from '../c47/c4734';

interface Item1577<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1577 { Compact, Expanded, Hidden }

export interface Component1577Props extends BaseProps {
  label?: string;
  initialMode?: Mode1577;
  children?: ReactNode;
}

function computeItems1577(seed: number, size: number): Item1577[] {
  const items: Item1577[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 911) % 997 });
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

export function Component1577({ id, depth, className, onSelect, label = 'Component 1577', initialMode = Mode1577.Compact }: Component1577Props) {
  const [mode, setMode] = useState<Mode1577>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1577(911, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1577.Compact ? Mode1577.Expanded : Mode1577.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1577.Hidden) return null;

  return (
    <section className={classNames('component-1577', className, mode === Mode1577.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1577.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4732 id={id + '-4732'} depth={depth + 1} onSelect={onSelect} />
        <Component4733 id={id + '-4733'} depth={depth + 1} onSelect={onSelect} />
        <Component4734 id={id + '-4734'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3622 } from '../c36/c3622';
import { Component3623 } from '../c36/c3623';
import { Component3624 } from '../c36/c3624';

interface Item1207<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1207 { Compact, Expanded, Hidden }

export interface Component1207Props extends BaseProps {
  label?: string;
  initialMode?: Mode1207;
  children?: ReactNode;
}

function computeItems1207(seed: number, size: number): Item1207[] {
  const items: Item1207[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 904) % 997 });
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

export function Component1207({ id, depth, className, onSelect, label = 'Component 1207', initialMode = Mode1207.Compact }: Component1207Props) {
  const [mode, setMode] = useState<Mode1207>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1207(904, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1207.Compact ? Mode1207.Expanded : Mode1207.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1207.Hidden) return null;

  return (
    <section className={classNames('component-1207', className, mode === Mode1207.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1207.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3622 id={id + '-3622'} depth={depth + 1} onSelect={onSelect} />
        <Component3623 id={id + '-3623'} depth={depth + 1} onSelect={onSelect} />
        <Component3624 id={id + '-3624'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

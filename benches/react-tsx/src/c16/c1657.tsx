import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4972 } from '../c49/c4972';
import { Component4973 } from '../c49/c4973';
import { Component4974 } from '../c49/c4974';

interface Item1657<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1657 { Compact, Expanded, Hidden }

export interface Component1657Props extends BaseProps {
  label?: string;
  initialMode?: Mode1657;
  children?: ReactNode;
}

function computeItems1657(seed: number, size: number): Item1657[] {
  const items: Item1657[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 559) % 997 });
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

export function Component1657({ id, depth, className, onSelect, label = 'Component 1657', initialMode = Mode1657.Compact }: Component1657Props) {
  const [mode, setMode] = useState<Mode1657>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1657(559, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1657.Compact ? Mode1657.Expanded : Mode1657.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1657.Hidden) return null;

  return (
    <section className={classNames('component-1657', className, mode === Mode1657.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1657.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4972 id={id + '-4972'} depth={depth + 1} onSelect={onSelect} />
        <Component4973 id={id + '-4973'} depth={depth + 1} onSelect={onSelect} />
        <Component4974 id={id + '-4974'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

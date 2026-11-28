import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3292 } from '../c32/c3292';
import { Component3293 } from '../c32/c3293';
import { Component3294 } from '../c32/c3294';

interface Item1097<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1097 { Compact, Expanded, Hidden }

export interface Component1097Props extends BaseProps {
  label?: string;
  initialMode?: Mode1097;
  children?: ReactNode;
}

function computeItems1097(seed: number, size: number): Item1097[] {
  const items: Item1097[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 621) % 997 });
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

export function Component1097({ id, depth, className, onSelect, label = 'Component 1097', initialMode = Mode1097.Compact }: Component1097Props) {
  const [mode, setMode] = useState<Mode1097>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1097(621, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1097.Compact ? Mode1097.Expanded : Mode1097.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1097.Hidden) return null;

  return (
    <section className={classNames('component-1097', className, mode === Mode1097.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1097.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3292 id={id + '-3292'} depth={depth + 1} onSelect={onSelect} />
        <Component3293 id={id + '-3293'} depth={depth + 1} onSelect={onSelect} />
        <Component3294 id={id + '-3294'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

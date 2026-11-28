import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4222 } from '../c42/c4222';
import { Component4223 } from '../c42/c4223';
import { Component4224 } from '../c42/c4224';

interface Item1407<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1407 { Compact, Expanded, Hidden }

export interface Component1407Props extends BaseProps {
  label?: string;
  initialMode?: Mode1407;
  children?: ReactNode;
}

function computeItems1407(seed: number, size: number): Item1407[] {
  const items: Item1407[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 636) % 997 });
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

export function Component1407({ id, depth, className, onSelect, label = 'Component 1407', initialMode = Mode1407.Compact }: Component1407Props) {
  const [mode, setMode] = useState<Mode1407>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1407(636, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1407.Compact ? Mode1407.Expanded : Mode1407.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1407.Hidden) return null;

  return (
    <section className={classNames('component-1407', className, mode === Mode1407.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1407.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4222 id={id + '-4222'} depth={depth + 1} onSelect={onSelect} />
        <Component4223 id={id + '-4223'} depth={depth + 1} onSelect={onSelect} />
        <Component4224 id={id + '-4224'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

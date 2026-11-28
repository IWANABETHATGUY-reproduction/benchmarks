import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4240 } from '../c42/c4240';
import { Component4241 } from '../c42/c4241';
import { Component4242 } from '../c42/c4242';

interface Item1413<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1413 { Compact, Expanded, Hidden }

export interface Component1413Props extends BaseProps {
  label?: string;
  initialMode?: Mode1413;
  children?: ReactNode;
}

function computeItems1413(seed: number, size: number): Item1413[] {
  const items: Item1413[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 609) % 997 });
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

export function Component1413({ id, depth, className, onSelect, label = 'Component 1413', initialMode = Mode1413.Compact }: Component1413Props) {
  const [mode, setMode] = useState<Mode1413>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1413(609, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1413.Compact ? Mode1413.Expanded : Mode1413.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1413.Hidden) return null;

  return (
    <section className={classNames('component-1413', className, mode === Mode1413.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1413.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4240 id={id + '-4240'} depth={depth + 1} onSelect={onSelect} />
        <Component4241 id={id + '-4241'} depth={depth + 1} onSelect={onSelect} />
        <Component4242 id={id + '-4242'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

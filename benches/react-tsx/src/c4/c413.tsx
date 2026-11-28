import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1240 } from '../c12/c1240';
import { Component1241 } from '../c12/c1241';
import { Component1242 } from '../c12/c1242';

interface Item413<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode413 { Compact, Expanded, Hidden }

export interface Component413Props extends BaseProps {
  label?: string;
  initialMode?: Mode413;
  children?: ReactNode;
}

function computeItems413(seed: number, size: number): Item413[] {
  const items: Item413[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 258) % 997 });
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

export function Component413({ id, depth, className, onSelect, label = 'Component 413', initialMode = Mode413.Compact }: Component413Props) {
  const [mode, setMode] = useState<Mode413>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems413(258, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode413.Compact ? Mode413.Expanded : Mode413.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode413.Hidden) return null;

  return (
    <section className={classNames('component-413', className, mode === Mode413.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode413.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1240 id={id + '-1240'} depth={depth + 1} onSelect={onSelect} />
        <Component1241 id={id + '-1241'} depth={depth + 1} onSelect={onSelect} />
        <Component1242 id={id + '-1242'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

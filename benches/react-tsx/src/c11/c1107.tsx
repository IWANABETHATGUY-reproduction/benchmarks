import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3322 } from '../c33/c3322';
import { Component3323 } from '../c33/c3323';
import { Component3324 } from '../c33/c3324';

interface Item1107<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1107 { Compact, Expanded, Hidden }

export interface Component1107Props extends BaseProps {
  label?: string;
  initialMode?: Mode1107;
  children?: ReactNode;
}

function computeItems1107(seed: number, size: number): Item1107[] {
  const items: Item1107[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 589) % 997 });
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

export function Component1107({ id, depth, className, onSelect, label = 'Component 1107', initialMode = Mode1107.Compact }: Component1107Props) {
  const [mode, setMode] = useState<Mode1107>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1107(589, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1107.Compact ? Mode1107.Expanded : Mode1107.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1107.Hidden) return null;

  return (
    <section className={classNames('component-1107', className, mode === Mode1107.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1107.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3322 id={id + '-3322'} depth={depth + 1} onSelect={onSelect} />
        <Component3323 id={id + '-3323'} depth={depth + 1} onSelect={onSelect} />
        <Component3324 id={id + '-3324'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

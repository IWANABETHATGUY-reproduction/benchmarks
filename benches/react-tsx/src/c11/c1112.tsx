import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3337 } from '../c33/c3337';
import { Component3338 } from '../c33/c3338';
import { Component3339 } from '../c33/c3339';

interface Item1112<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1112 { Compact, Expanded, Hidden }

export interface Component1112Props extends BaseProps {
  label?: string;
  initialMode?: Mode1112;
  children?: ReactNode;
}

function computeItems1112(seed: number, size: number): Item1112[] {
  const items: Item1112[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 655) % 997 });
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

export function Component1112({ id, depth, className, onSelect, label = 'Component 1112', initialMode = Mode1112.Compact }: Component1112Props) {
  const [mode, setMode] = useState<Mode1112>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1112(655, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1112.Compact ? Mode1112.Expanded : Mode1112.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1112.Hidden) return null;

  return (
    <section className={classNames('component-1112', className, mode === Mode1112.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1112.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3337 id={id + '-3337'} depth={depth + 1} onSelect={onSelect} />
        <Component3338 id={id + '-3338'} depth={depth + 1} onSelect={onSelect} />
        <Component3339 id={id + '-3339'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

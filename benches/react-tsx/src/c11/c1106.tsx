import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3319 } from '../c33/c3319';
import { Component3320 } from '../c33/c3320';
import { Component3321 } from '../c33/c3321';

interface Item1106<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1106 { Compact, Expanded, Hidden }

export interface Component1106Props extends BaseProps {
  label?: string;
  initialMode?: Mode1106;
  children?: ReactNode;
}

function computeItems1106(seed: number, size: number): Item1106[] {
  const items: Item1106[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 704) % 997 });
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

export function Component1106({ id, depth, className, onSelect, label = 'Component 1106', initialMode = Mode1106.Compact }: Component1106Props) {
  const [mode, setMode] = useState<Mode1106>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1106(704, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1106.Compact ? Mode1106.Expanded : Mode1106.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1106.Hidden) return null;

  return (
    <section className={classNames('component-1106', className, mode === Mode1106.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1106.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3319 id={id + '-3319'} depth={depth + 1} onSelect={onSelect} />
        <Component3320 id={id + '-3320'} depth={depth + 1} onSelect={onSelect} />
        <Component3321 id={id + '-3321'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

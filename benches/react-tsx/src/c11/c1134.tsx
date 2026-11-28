import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3403 } from '../c34/c3403';
import { Component3404 } from '../c34/c3404';
import { Component3405 } from '../c34/c3405';

interface Item1134<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1134 { Compact, Expanded, Hidden }

export interface Component1134Props extends BaseProps {
  label?: string;
  initialMode?: Mode1134;
  children?: ReactNode;
}

function computeItems1134(seed: number, size: number): Item1134[] {
  const items: Item1134[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 612) % 997 });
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

export function Component1134({ id, depth, className, onSelect, label = 'Component 1134', initialMode = Mode1134.Compact }: Component1134Props) {
  const [mode, setMode] = useState<Mode1134>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1134(612, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1134.Compact ? Mode1134.Expanded : Mode1134.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1134.Hidden) return null;

  return (
    <section className={classNames('component-1134', className, mode === Mode1134.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1134.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3403 id={id + '-3403'} depth={depth + 1} onSelect={onSelect} />
        <Component3404 id={id + '-3404'} depth={depth + 1} onSelect={onSelect} />
        <Component3405 id={id + '-3405'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

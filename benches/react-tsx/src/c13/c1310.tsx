import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3931 } from '../c39/c3931';
import { Component3932 } from '../c39/c3932';
import { Component3933 } from '../c39/c3933';

interface Item1310<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1310 { Compact, Expanded, Hidden }

export interface Component1310Props extends BaseProps {
  label?: string;
  initialMode?: Mode1310;
  children?: ReactNode;
}

function computeItems1310(seed: number, size: number): Item1310[] {
  const items: Item1310[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 769) % 997 });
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

export function Component1310({ id, depth, className, onSelect, label = 'Component 1310', initialMode = Mode1310.Compact }: Component1310Props) {
  const [mode, setMode] = useState<Mode1310>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1310(769, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1310.Compact ? Mode1310.Expanded : Mode1310.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1310.Hidden) return null;

  return (
    <section className={classNames('component-1310', className, mode === Mode1310.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1310.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3931 id={id + '-3931'} depth={depth + 1} onSelect={onSelect} />
        <Component3932 id={id + '-3932'} depth={depth + 1} onSelect={onSelect} />
        <Component3933 id={id + '-3933'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

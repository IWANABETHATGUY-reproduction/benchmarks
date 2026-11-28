import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3712 } from '../c37/c3712';
import { Component3713 } from '../c37/c3713';
import { Component3714 } from '../c37/c3714';

interface Item1237<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1237 { Compact, Expanded, Hidden }

export interface Component1237Props extends BaseProps {
  label?: string;
  initialMode?: Mode1237;
  children?: ReactNode;
}

function computeItems1237(seed: number, size: number): Item1237[] {
  const items: Item1237[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 795) % 997 });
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

export function Component1237({ id, depth, className, onSelect, label = 'Component 1237', initialMode = Mode1237.Compact }: Component1237Props) {
  const [mode, setMode] = useState<Mode1237>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1237(795, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1237.Compact ? Mode1237.Expanded : Mode1237.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1237.Hidden) return null;

  return (
    <section className={classNames('component-1237', className, mode === Mode1237.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1237.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3712 id={id + '-3712'} depth={depth + 1} onSelect={onSelect} />
        <Component3713 id={id + '-3713'} depth={depth + 1} onSelect={onSelect} />
        <Component3714 id={id + '-3714'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

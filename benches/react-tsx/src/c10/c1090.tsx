import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3271 } from '../c32/c3271';
import { Component3272 } from '../c32/c3272';
import { Component3273 } from '../c32/c3273';

interface Item1090<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1090 { Compact, Expanded, Hidden }

export interface Component1090Props extends BaseProps {
  label?: string;
  initialMode?: Mode1090;
  children?: ReactNode;
}

function computeItems1090(seed: number, size: number): Item1090[] {
  const items: Item1090[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 971) % 997 });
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

export function Component1090({ id, depth, className, onSelect, label = 'Component 1090', initialMode = Mode1090.Compact }: Component1090Props) {
  const [mode, setMode] = useState<Mode1090>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1090(971, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1090.Compact ? Mode1090.Expanded : Mode1090.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1090.Hidden) return null;

  return (
    <section className={classNames('component-1090', className, mode === Mode1090.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1090.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3271 id={id + '-3271'} depth={depth + 1} onSelect={onSelect} />
        <Component3272 id={id + '-3272'} depth={depth + 1} onSelect={onSelect} />
        <Component3273 id={id + '-3273'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

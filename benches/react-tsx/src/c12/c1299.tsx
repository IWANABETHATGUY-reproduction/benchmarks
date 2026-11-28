import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3898 } from '../c38/c3898';
import { Component3899 } from '../c38/c3899';
import { Component3900 } from '../c39/c3900';

interface Item1299<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1299 { Compact, Expanded, Hidden }

export interface Component1299Props extends BaseProps {
  label?: string;
  initialMode?: Mode1299;
  children?: ReactNode;
}

function computeItems1299(seed: number, size: number): Item1299[] {
  const items: Item1299[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 384) % 997 });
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

export function Component1299({ id, depth, className, onSelect, label = 'Component 1299', initialMode = Mode1299.Compact }: Component1299Props) {
  const [mode, setMode] = useState<Mode1299>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1299(384, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1299.Compact ? Mode1299.Expanded : Mode1299.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1299.Hidden) return null;

  return (
    <section className={classNames('component-1299', className, mode === Mode1299.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1299.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3898 id={id + '-3898'} depth={depth + 1} onSelect={onSelect} />
        <Component3899 id={id + '-3899'} depth={depth + 1} onSelect={onSelect} />
        <Component3900 id={id + '-3900'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

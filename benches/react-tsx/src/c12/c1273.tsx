import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3820 } from '../c38/c3820';
import { Component3821 } from '../c38/c3821';
import { Component3822 } from '../c38/c3822';

interface Item1273<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1273 { Compact, Expanded, Hidden }

export interface Component1273Props extends BaseProps {
  label?: string;
  initialMode?: Mode1273;
  children?: ReactNode;
}

function computeItems1273(seed: number, size: number): Item1273[] {
  const items: Item1273[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 55) % 997 });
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

export function Component1273({ id, depth, className, onSelect, label = 'Component 1273', initialMode = Mode1273.Compact }: Component1273Props) {
  const [mode, setMode] = useState<Mode1273>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1273(55, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1273.Compact ? Mode1273.Expanded : Mode1273.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1273.Hidden) return null;

  return (
    <section className={classNames('component-1273', className, mode === Mode1273.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1273.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3820 id={id + '-3820'} depth={depth + 1} onSelect={onSelect} />
        <Component3821 id={id + '-3821'} depth={depth + 1} onSelect={onSelect} />
        <Component3822 id={id + '-3822'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

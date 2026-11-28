import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3550 } from '../c35/c3550';
import { Component3551 } from '../c35/c3551';
import { Component3552 } from '../c35/c3552';

interface Item1183<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1183 { Compact, Expanded, Hidden }

export interface Component1183Props extends BaseProps {
  label?: string;
  initialMode?: Mode1183;
  children?: ReactNode;
}

function computeItems1183(seed: number, size: number): Item1183[] {
  const items: Item1183[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 123) % 997 });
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

export function Component1183({ id, depth, className, onSelect, label = 'Component 1183', initialMode = Mode1183.Compact }: Component1183Props) {
  const [mode, setMode] = useState<Mode1183>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1183(123, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1183.Compact ? Mode1183.Expanded : Mode1183.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1183.Hidden) return null;

  return (
    <section className={classNames('component-1183', className, mode === Mode1183.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1183.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3550 id={id + '-3550'} depth={depth + 1} onSelect={onSelect} />
        <Component3551 id={id + '-3551'} depth={depth + 1} onSelect={onSelect} />
        <Component3552 id={id + '-3552'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

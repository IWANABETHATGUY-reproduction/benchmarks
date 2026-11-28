import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3499 } from '../c34/c3499';
import { Component3500 } from '../c35/c3500';
import { Component3501 } from '../c35/c3501';

interface Item1166<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1166 { Compact, Expanded, Hidden }

export interface Component1166Props extends BaseProps {
  label?: string;
  initialMode?: Mode1166;
  children?: ReactNode;
}

function computeItems1166(seed: number, size: number): Item1166[] {
  const items: Item1166[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 931) % 997 });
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

export function Component1166({ id, depth, className, onSelect, label = 'Component 1166', initialMode = Mode1166.Compact }: Component1166Props) {
  const [mode, setMode] = useState<Mode1166>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1166(931, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1166.Compact ? Mode1166.Expanded : Mode1166.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1166.Hidden) return null;

  return (
    <section className={classNames('component-1166', className, mode === Mode1166.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1166.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3499 id={id + '-3499'} depth={depth + 1} onSelect={onSelect} />
        <Component3500 id={id + '-3500'} depth={depth + 1} onSelect={onSelect} />
        <Component3501 id={id + '-3501'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

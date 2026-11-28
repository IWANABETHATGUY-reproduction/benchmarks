import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3343 } from '../c33/c3343';
import { Component3344 } from '../c33/c3344';
import { Component3345 } from '../c33/c3345';

interface Item1114<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1114 { Compact, Expanded, Hidden }

export interface Component1114Props extends BaseProps {
  label?: string;
  initialMode?: Mode1114;
  children?: ReactNode;
}

function computeItems1114(seed: number, size: number): Item1114[] {
  const items: Item1114[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 298) % 997 });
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

export function Component1114({ id, depth, className, onSelect, label = 'Component 1114', initialMode = Mode1114.Compact }: Component1114Props) {
  const [mode, setMode] = useState<Mode1114>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1114(298, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1114.Compact ? Mode1114.Expanded : Mode1114.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1114.Hidden) return null;

  return (
    <section className={classNames('component-1114', className, mode === Mode1114.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1114.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3343 id={id + '-3343'} depth={depth + 1} onSelect={onSelect} />
        <Component3344 id={id + '-3344'} depth={depth + 1} onSelect={onSelect} />
        <Component3345 id={id + '-3345'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

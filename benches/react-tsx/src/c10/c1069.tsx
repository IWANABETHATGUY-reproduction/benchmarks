import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3208 } from '../c32/c3208';
import { Component3209 } from '../c32/c3209';
import { Component3210 } from '../c32/c3210';

interface Item1069<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1069 { Compact, Expanded, Hidden }

export interface Component1069Props extends BaseProps {
  label?: string;
  initialMode?: Mode1069;
  children?: ReactNode;
}

function computeItems1069(seed: number, size: number): Item1069[] {
  const items: Item1069[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 320) % 997 });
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

export function Component1069({ id, depth, className, onSelect, label = 'Component 1069', initialMode = Mode1069.Compact }: Component1069Props) {
  const [mode, setMode] = useState<Mode1069>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1069(320, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1069.Compact ? Mode1069.Expanded : Mode1069.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1069.Hidden) return null;

  return (
    <section className={classNames('component-1069', className, mode === Mode1069.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1069.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3208 id={id + '-3208'} depth={depth + 1} onSelect={onSelect} />
        <Component3209 id={id + '-3209'} depth={depth + 1} onSelect={onSelect} />
        <Component3210 id={id + '-3210'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

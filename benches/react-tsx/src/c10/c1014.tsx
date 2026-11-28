import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3043 } from '../c30/c3043';
import { Component3044 } from '../c30/c3044';
import { Component3045 } from '../c30/c3045';

interface Item1014<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1014 { Compact, Expanded, Hidden }

export interface Component1014Props extends BaseProps {
  label?: string;
  initialMode?: Mode1014;
  children?: ReactNode;
}

function computeItems1014(seed: number, size: number): Item1014[] {
  const items: Item1014[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 580) % 997 });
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

export function Component1014({ id, depth, className, onSelect, label = 'Component 1014', initialMode = Mode1014.Compact }: Component1014Props) {
  const [mode, setMode] = useState<Mode1014>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1014(580, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1014.Compact ? Mode1014.Expanded : Mode1014.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1014.Hidden) return null;

  return (
    <section className={classNames('component-1014', className, mode === Mode1014.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1014.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3043 id={id + '-3043'} depth={depth + 1} onSelect={onSelect} />
        <Component3044 id={id + '-3044'} depth={depth + 1} onSelect={onSelect} />
        <Component3045 id={id + '-3045'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

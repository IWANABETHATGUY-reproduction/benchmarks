import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3301 } from '../c33/c3301';
import { Component3302 } from '../c33/c3302';
import { Component3303 } from '../c33/c3303';

interface Item1100<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1100 { Compact, Expanded, Hidden }

export interface Component1100Props extends BaseProps {
  label?: string;
  initialMode?: Mode1100;
  children?: ReactNode;
}

function computeItems1100(seed: number, size: number): Item1100[] {
  const items: Item1100[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 255) % 997 });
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

export function Component1100({ id, depth, className, onSelect, label = 'Component 1100', initialMode = Mode1100.Compact }: Component1100Props) {
  const [mode, setMode] = useState<Mode1100>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1100(255, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1100.Compact ? Mode1100.Expanded : Mode1100.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1100.Hidden) return null;

  return (
    <section className={classNames('component-1100', className, mode === Mode1100.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1100.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3301 id={id + '-3301'} depth={depth + 1} onSelect={onSelect} />
        <Component3302 id={id + '-3302'} depth={depth + 1} onSelect={onSelect} />
        <Component3303 id={id + '-3303'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3790 } from '../c37/c3790';
import { Component3791 } from '../c37/c3791';
import { Component3792 } from '../c37/c3792';

interface Item1263<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1263 { Compact, Expanded, Hidden }

export interface Component1263Props extends BaseProps {
  label?: string;
  initialMode?: Mode1263;
  children?: ReactNode;
}

function computeItems1263(seed: number, size: number): Item1263[] {
  const items: Item1263[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 524) % 997 });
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

export function Component1263({ id, depth, className, onSelect, label = 'Component 1263', initialMode = Mode1263.Compact }: Component1263Props) {
  const [mode, setMode] = useState<Mode1263>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1263(524, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1263.Compact ? Mode1263.Expanded : Mode1263.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1263.Hidden) return null;

  return (
    <section className={classNames('component-1263', className, mode === Mode1263.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1263.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3790 id={id + '-3790'} depth={depth + 1} onSelect={onSelect} />
        <Component3791 id={id + '-3791'} depth={depth + 1} onSelect={onSelect} />
        <Component3792 id={id + '-3792'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

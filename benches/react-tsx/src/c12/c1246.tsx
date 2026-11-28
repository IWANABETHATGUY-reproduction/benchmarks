import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3739 } from '../c37/c3739';
import { Component3740 } from '../c37/c3740';
import { Component3741 } from '../c37/c3741';

interface Item1246<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1246 { Compact, Expanded, Hidden }

export interface Component1246Props extends BaseProps {
  label?: string;
  initialMode?: Mode1246;
  children?: ReactNode;
}

function computeItems1246(seed: number, size: number): Item1246[] {
  const items: Item1246[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 2) % 997 });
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

export function Component1246({ id, depth, className, onSelect, label = 'Component 1246', initialMode = Mode1246.Compact }: Component1246Props) {
  const [mode, setMode] = useState<Mode1246>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1246(2, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1246.Compact ? Mode1246.Expanded : Mode1246.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1246.Hidden) return null;

  return (
    <section className={classNames('component-1246', className, mode === Mode1246.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1246.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3739 id={id + '-3739'} depth={depth + 1} onSelect={onSelect} />
        <Component3740 id={id + '-3740'} depth={depth + 1} onSelect={onSelect} />
        <Component3741 id={id + '-3741'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

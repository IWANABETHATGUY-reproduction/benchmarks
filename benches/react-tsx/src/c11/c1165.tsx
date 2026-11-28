import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3496 } from '../c34/c3496';
import { Component3497 } from '../c34/c3497';
import { Component3498 } from '../c34/c3498';

interface Item1165<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1165 { Compact, Expanded, Hidden }

export interface Component1165Props extends BaseProps {
  label?: string;
  initialMode?: Mode1165;
  children?: ReactNode;
}

function computeItems1165(seed: number, size: number): Item1165[] {
  const items: Item1165[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 139) % 997 });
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

export function Component1165({ id, depth, className, onSelect, label = 'Component 1165', initialMode = Mode1165.Compact }: Component1165Props) {
  const [mode, setMode] = useState<Mode1165>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1165(139, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1165.Compact ? Mode1165.Expanded : Mode1165.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1165.Hidden) return null;

  return (
    <section className={classNames('component-1165', className, mode === Mode1165.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1165.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3496 id={id + '-3496'} depth={depth + 1} onSelect={onSelect} />
        <Component3497 id={id + '-3497'} depth={depth + 1} onSelect={onSelect} />
        <Component3498 id={id + '-3498'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1627 } from '../c16/c1627';
import { Component1628 } from '../c16/c1628';
import { Component1629 } from '../c16/c1629';

interface Item542<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode542 { Compact, Expanded, Hidden }

export interface Component542Props extends BaseProps {
  label?: string;
  initialMode?: Mode542;
  children?: ReactNode;
}

function computeItems542(seed: number, size: number): Item542[] {
  const items: Item542[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 404) % 997 });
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

export function Component542({ id, depth, className, onSelect, label = 'Component 542', initialMode = Mode542.Compact }: Component542Props) {
  const [mode, setMode] = useState<Mode542>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems542(404, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode542.Compact ? Mode542.Expanded : Mode542.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode542.Hidden) return null;

  return (
    <section className={classNames('component-542', className, mode === Mode542.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode542.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1627 id={id + '-1627'} depth={depth + 1} onSelect={onSelect} />
        <Component1628 id={id + '-1628'} depth={depth + 1} onSelect={onSelect} />
        <Component1629 id={id + '-1629'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

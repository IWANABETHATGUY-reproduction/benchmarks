import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3970 } from '../c39/c3970';
import { Component3971 } from '../c39/c3971';
import { Component3972 } from '../c39/c3972';

interface Item1323<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1323 { Compact, Expanded, Hidden }

export interface Component1323Props extends BaseProps {
  label?: string;
  initialMode?: Mode1323;
  children?: ReactNode;
}

function computeItems1323(seed: number, size: number): Item1323[] {
  const items: Item1323[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 657) % 997 });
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

export function Component1323({ id, depth, className, onSelect, label = 'Component 1323', initialMode = Mode1323.Compact }: Component1323Props) {
  const [mode, setMode] = useState<Mode1323>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1323(657, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1323.Compact ? Mode1323.Expanded : Mode1323.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1323.Hidden) return null;

  return (
    <section className={classNames('component-1323', className, mode === Mode1323.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1323.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3970 id={id + '-3970'} depth={depth + 1} onSelect={onSelect} />
        <Component3971 id={id + '-3971'} depth={depth + 1} onSelect={onSelect} />
        <Component3972 id={id + '-3972'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

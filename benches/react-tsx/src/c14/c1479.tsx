import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4438 } from '../c44/c4438';
import { Component4439 } from '../c44/c4439';
import { Component4440 } from '../c44/c4440';

interface Item1479<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1479 { Compact, Expanded, Hidden }

export interface Component1479Props extends BaseProps {
  label?: string;
  initialMode?: Mode1479;
  children?: ReactNode;
}

function computeItems1479(seed: number, size: number): Item1479[] {
  const items: Item1479[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 798) % 997 });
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

export function Component1479({ id, depth, className, onSelect, label = 'Component 1479', initialMode = Mode1479.Compact }: Component1479Props) {
  const [mode, setMode] = useState<Mode1479>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1479(798, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1479.Compact ? Mode1479.Expanded : Mode1479.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1479.Hidden) return null;

  return (
    <section className={classNames('component-1479', className, mode === Mode1479.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1479.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4438 id={id + '-4438'} depth={depth + 1} onSelect={onSelect} />
        <Component4439 id={id + '-4439'} depth={depth + 1} onSelect={onSelect} />
        <Component4440 id={id + '-4440'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

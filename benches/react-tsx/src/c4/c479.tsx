import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1438 } from '../c14/c1438';
import { Component1439 } from '../c14/c1439';
import { Component1440 } from '../c14/c1440';

interface Item479<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode479 { Compact, Expanded, Hidden }

export interface Component479Props extends BaseProps {
  label?: string;
  initialMode?: Mode479;
  children?: ReactNode;
}

function computeItems479(seed: number, size: number): Item479[] {
  const items: Item479[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 329) % 997 });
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

export function Component479({ id, depth, className, onSelect, label = 'Component 479', initialMode = Mode479.Compact }: Component479Props) {
  const [mode, setMode] = useState<Mode479>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems479(329, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode479.Compact ? Mode479.Expanded : Mode479.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode479.Hidden) return null;

  return (
    <section className={classNames('component-479', className, mode === Mode479.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode479.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1438 id={id + '-1438'} depth={depth + 1} onSelect={onSelect} />
        <Component1439 id={id + '-1439'} depth={depth + 1} onSelect={onSelect} />
        <Component1440 id={id + '-1440'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

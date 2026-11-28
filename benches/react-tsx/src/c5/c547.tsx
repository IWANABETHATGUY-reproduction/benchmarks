import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1642 } from '../c16/c1642';
import { Component1643 } from '../c16/c1643';
import { Component1644 } from '../c16/c1644';

interface Item547<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode547 { Compact, Expanded, Hidden }

export interface Component547Props extends BaseProps {
  label?: string;
  initialMode?: Mode547;
  children?: ReactNode;
}

function computeItems547(seed: number, size: number): Item547[] {
  const items: Item547[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 90) % 997 });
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

export function Component547({ id, depth, className, onSelect, label = 'Component 547', initialMode = Mode547.Compact }: Component547Props) {
  const [mode, setMode] = useState<Mode547>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems547(90, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode547.Compact ? Mode547.Expanded : Mode547.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode547.Hidden) return null;

  return (
    <section className={classNames('component-547', className, mode === Mode547.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode547.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1642 id={id + '-1642'} depth={depth + 1} onSelect={onSelect} />
        <Component1643 id={id + '-1643'} depth={depth + 1} onSelect={onSelect} />
        <Component1644 id={id + '-1644'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

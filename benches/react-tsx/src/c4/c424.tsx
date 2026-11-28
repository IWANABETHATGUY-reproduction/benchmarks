import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1273 } from '../c12/c1273';
import { Component1274 } from '../c12/c1274';
import { Component1275 } from '../c12/c1275';

interface Item424<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode424 { Compact, Expanded, Hidden }

export interface Component424Props extends BaseProps {
  label?: string;
  initialMode?: Mode424;
  children?: ReactNode;
}

function computeItems424(seed: number, size: number): Item424[] {
  const items: Item424[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 58) % 997 });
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

export function Component424({ id, depth, className, onSelect, label = 'Component 424', initialMode = Mode424.Compact }: Component424Props) {
  const [mode, setMode] = useState<Mode424>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems424(58, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode424.Compact ? Mode424.Expanded : Mode424.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode424.Hidden) return null;

  return (
    <section className={classNames('component-424', className, mode === Mode424.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode424.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1273 id={id + '-1273'} depth={depth + 1} onSelect={onSelect} />
        <Component1274 id={id + '-1274'} depth={depth + 1} onSelect={onSelect} />
        <Component1275 id={id + '-1275'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3997 } from '../c39/c3997';
import { Component3998 } from '../c39/c3998';
import { Component3999 } from '../c39/c3999';

interface Item1332<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1332 { Compact, Expanded, Hidden }

export interface Component1332Props extends BaseProps {
  label?: string;
  initialMode?: Mode1332;
  children?: ReactNode;
}

function computeItems1332(seed: number, size: number): Item1332[] {
  const items: Item1332[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 205) % 997 });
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

export function Component1332({ id, depth, className, onSelect, label = 'Component 1332', initialMode = Mode1332.Compact }: Component1332Props) {
  const [mode, setMode] = useState<Mode1332>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1332(205, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1332.Compact ? Mode1332.Expanded : Mode1332.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1332.Hidden) return null;

  return (
    <section className={classNames('component-1332', className, mode === Mode1332.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1332.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3997 id={id + '-3997'} depth={depth + 1} onSelect={onSelect} />
        <Component3998 id={id + '-3998'} depth={depth + 1} onSelect={onSelect} />
        <Component3999 id={id + '-3999'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3859 } from '../c38/c3859';
import { Component3860 } from '../c38/c3860';
import { Component3861 } from '../c38/c3861';

interface Item1286<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1286 { Compact, Expanded, Hidden }

export interface Component1286Props extends BaseProps {
  label?: string;
  initialMode?: Mode1286;
  children?: ReactNode;
}

function computeItems1286(seed: number, size: number): Item1286[] {
  const items: Item1286[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 488) % 997 });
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

export function Component1286({ id, depth, className, onSelect, label = 'Component 1286', initialMode = Mode1286.Compact }: Component1286Props) {
  const [mode, setMode] = useState<Mode1286>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1286(488, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1286.Compact ? Mode1286.Expanded : Mode1286.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1286.Hidden) return null;

  return (
    <section className={classNames('component-1286', className, mode === Mode1286.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1286.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3859 id={id + '-3859'} depth={depth + 1} onSelect={onSelect} />
        <Component3860 id={id + '-3860'} depth={depth + 1} onSelect={onSelect} />
        <Component3861 id={id + '-3861'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

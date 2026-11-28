import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3280 } from '../c32/c3280';
import { Component3281 } from '../c32/c3281';
import { Component3282 } from '../c32/c3282';

interface Item1093<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1093 { Compact, Expanded, Hidden }

export interface Component1093Props extends BaseProps {
  label?: string;
  initialMode?: Mode1093;
  children?: ReactNode;
}

function computeItems1093(seed: number, size: number): Item1093[] {
  const items: Item1093[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 640) % 997 });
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

export function Component1093({ id, depth, className, onSelect, label = 'Component 1093', initialMode = Mode1093.Compact }: Component1093Props) {
  const [mode, setMode] = useState<Mode1093>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1093(640, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1093.Compact ? Mode1093.Expanded : Mode1093.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1093.Hidden) return null;

  return (
    <section className={classNames('component-1093', className, mode === Mode1093.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1093.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3280 id={id + '-3280'} depth={depth + 1} onSelect={onSelect} />
        <Component3281 id={id + '-3281'} depth={depth + 1} onSelect={onSelect} />
        <Component3282 id={id + '-3282'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

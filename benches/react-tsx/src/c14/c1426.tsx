import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4279 } from '../c42/c4279';
import { Component4280 } from '../c42/c4280';
import { Component4281 } from '../c42/c4281';

interface Item1426<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1426 { Compact, Expanded, Hidden }

export interface Component1426Props extends BaseProps {
  label?: string;
  initialMode?: Mode1426;
  children?: ReactNode;
}

function computeItems1426(seed: number, size: number): Item1426[] {
  const items: Item1426[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 957) % 997 });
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

export function Component1426({ id, depth, className, onSelect, label = 'Component 1426', initialMode = Mode1426.Compact }: Component1426Props) {
  const [mode, setMode] = useState<Mode1426>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1426(957, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1426.Compact ? Mode1426.Expanded : Mode1426.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1426.Hidden) return null;

  return (
    <section className={classNames('component-1426', className, mode === Mode1426.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1426.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4279 id={id + '-4279'} depth={depth + 1} onSelect={onSelect} />
        <Component4280 id={id + '-4280'} depth={depth + 1} onSelect={onSelect} />
        <Component4281 id={id + '-4281'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

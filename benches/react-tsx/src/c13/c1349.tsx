import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4048 } from '../c40/c4048';
import { Component4049 } from '../c40/c4049';
import { Component4050 } from '../c40/c4050';

interface Item1349<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1349 { Compact, Expanded, Hidden }

export interface Component1349Props extends BaseProps {
  label?: string;
  initialMode?: Mode1349;
  children?: ReactNode;
}

function computeItems1349(seed: number, size: number): Item1349[] {
  const items: Item1349[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 263) % 997 });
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

export function Component1349({ id, depth, className, onSelect, label = 'Component 1349', initialMode = Mode1349.Compact }: Component1349Props) {
  const [mode, setMode] = useState<Mode1349>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1349(263, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1349.Compact ? Mode1349.Expanded : Mode1349.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1349.Hidden) return null;

  return (
    <section className={classNames('component-1349', className, mode === Mode1349.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1349.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4048 id={id + '-4048'} depth={depth + 1} onSelect={onSelect} />
        <Component4049 id={id + '-4049'} depth={depth + 1} onSelect={onSelect} />
        <Component4050 id={id + '-4050'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

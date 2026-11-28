import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3862 } from '../c38/c3862';
import { Component3863 } from '../c38/c3863';
import { Component3864 } from '../c38/c3864';

interface Item1287<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1287 { Compact, Expanded, Hidden }

export interface Component1287Props extends BaseProps {
  label?: string;
  initialMode?: Mode1287;
  children?: ReactNode;
}

function computeItems1287(seed: number, size: number): Item1287[] {
  const items: Item1287[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 732) % 997 });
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

export function Component1287({ id, depth, className, onSelect, label = 'Component 1287', initialMode = Mode1287.Compact }: Component1287Props) {
  const [mode, setMode] = useState<Mode1287>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1287(732, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1287.Compact ? Mode1287.Expanded : Mode1287.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1287.Hidden) return null;

  return (
    <section className={classNames('component-1287', className, mode === Mode1287.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1287.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3862 id={id + '-3862'} depth={depth + 1} onSelect={onSelect} />
        <Component3863 id={id + '-3863'} depth={depth + 1} onSelect={onSelect} />
        <Component3864 id={id + '-3864'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

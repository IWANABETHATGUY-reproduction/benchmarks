import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2356 } from '../c23/c2356';
import { Component2357 } from '../c23/c2357';
import { Component2358 } from '../c23/c2358';

interface Item785<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode785 { Compact, Expanded, Hidden }

export interface Component785Props extends BaseProps {
  label?: string;
  initialMode?: Mode785;
  children?: ReactNode;
}

function computeItems785(seed: number, size: number): Item785[] {
  const items: Item785[] = [];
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

export function Component785({ id, depth, className, onSelect, label = 'Component 785', initialMode = Mode785.Compact }: Component785Props) {
  const [mode, setMode] = useState<Mode785>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems785(640, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode785.Compact ? Mode785.Expanded : Mode785.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode785.Hidden) return null;

  return (
    <section className={classNames('component-785', className, mode === Mode785.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode785.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2356 id={id + '-2356'} depth={depth + 1} onSelect={onSelect} />
        <Component2357 id={id + '-2357'} depth={depth + 1} onSelect={onSelect} />
        <Component2358 id={id + '-2358'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

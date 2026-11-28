import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component964 } from '../c9/c964';
import { Component965 } from '../c9/c965';
import { Component966 } from '../c9/c966';

interface Item321<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode321 { Compact, Expanded, Hidden }

export interface Component321Props extends BaseProps {
  label?: string;
  initialMode?: Mode321;
  children?: ReactNode;
}

function computeItems321(seed: number, size: number): Item321[] {
  const items: Item321[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 34) % 997 });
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

export function Component321({ id, depth, className, onSelect, label = 'Component 321', initialMode = Mode321.Compact }: Component321Props) {
  const [mode, setMode] = useState<Mode321>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems321(34, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode321.Compact ? Mode321.Expanded : Mode321.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode321.Hidden) return null;

  return (
    <section className={classNames('component-321', className, mode === Mode321.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode321.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component964 id={id + '-964'} depth={depth + 1} onSelect={onSelect} />
        <Component965 id={id + '-965'} depth={depth + 1} onSelect={onSelect} />
        <Component966 id={id + '-966'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

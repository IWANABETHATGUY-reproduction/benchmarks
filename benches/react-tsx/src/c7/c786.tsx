import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2359 } from '../c23/c2359';
import { Component2360 } from '../c23/c2360';
import { Component2361 } from '../c23/c2361';

interface Item786<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode786 { Compact, Expanded, Hidden }

export interface Component786Props extends BaseProps {
  label?: string;
  initialMode?: Mode786;
  children?: ReactNode;
}

function computeItems786(seed: number, size: number): Item786[] {
  const items: Item786[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 377) % 997 });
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

export function Component786({ id, depth, className, onSelect, label = 'Component 786', initialMode = Mode786.Compact }: Component786Props) {
  const [mode, setMode] = useState<Mode786>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems786(377, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode786.Compact ? Mode786.Expanded : Mode786.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode786.Hidden) return null;

  return (
    <section className={classNames('component-786', className, mode === Mode786.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode786.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2359 id={id + '-2359'} depth={depth + 1} onSelect={onSelect} />
        <Component2360 id={id + '-2360'} depth={depth + 1} onSelect={onSelect} />
        <Component2361 id={id + '-2361'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

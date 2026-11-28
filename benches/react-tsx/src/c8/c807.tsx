import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2422 } from '../c24/c2422';
import { Component2423 } from '../c24/c2423';
import { Component2424 } from '../c24/c2424';

interface Item807<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode807 { Compact, Expanded, Hidden }

export interface Component807Props extends BaseProps {
  label?: string;
  initialMode?: Mode807;
  children?: ReactNode;
}

function computeItems807(seed: number, size: number): Item807[] {
  const items: Item807[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 88) % 997 });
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

export function Component807({ id, depth, className, onSelect, label = 'Component 807', initialMode = Mode807.Compact }: Component807Props) {
  const [mode, setMode] = useState<Mode807>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems807(88, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode807.Compact ? Mode807.Expanded : Mode807.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode807.Hidden) return null;

  return (
    <section className={classNames('component-807', className, mode === Mode807.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode807.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2422 id={id + '-2422'} depth={depth + 1} onSelect={onSelect} />
        <Component2423 id={id + '-2423'} depth={depth + 1} onSelect={onSelect} />
        <Component2424 id={id + '-2424'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

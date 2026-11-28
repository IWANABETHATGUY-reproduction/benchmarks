import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2695 } from '../c26/c2695';
import { Component2696 } from '../c26/c2696';
import { Component2697 } from '../c26/c2697';

interface Item898<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode898 { Compact, Expanded, Hidden }

export interface Component898Props extends BaseProps {
  label?: string;
  initialMode?: Mode898;
  children?: ReactNode;
}

function computeItems898(seed: number, size: number): Item898[] {
  const items: Item898[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 614) % 997 });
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

export function Component898({ id, depth, className, onSelect, label = 'Component 898', initialMode = Mode898.Compact }: Component898Props) {
  const [mode, setMode] = useState<Mode898>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems898(614, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode898.Compact ? Mode898.Expanded : Mode898.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode898.Hidden) return null;

  return (
    <section className={classNames('component-898', className, mode === Mode898.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode898.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2695 id={id + '-2695'} depth={depth + 1} onSelect={onSelect} />
        <Component2696 id={id + '-2696'} depth={depth + 1} onSelect={onSelect} />
        <Component2697 id={id + '-2697'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

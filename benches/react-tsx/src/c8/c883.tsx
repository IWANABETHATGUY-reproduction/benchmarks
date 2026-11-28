import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2650 } from '../c26/c2650';
import { Component2651 } from '../c26/c2651';
import { Component2652 } from '../c26/c2652';

interface Item883<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode883 { Compact, Expanded, Hidden }

export interface Component883Props extends BaseProps {
  label?: string;
  initialMode?: Mode883;
  children?: ReactNode;
}

function computeItems883(seed: number, size: number): Item883[] {
  const items: Item883[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 888) % 997 });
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

export function Component883({ id, depth, className, onSelect, label = 'Component 883', initialMode = Mode883.Compact }: Component883Props) {
  const [mode, setMode] = useState<Mode883>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems883(888, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode883.Compact ? Mode883.Expanded : Mode883.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode883.Hidden) return null;

  return (
    <section className={classNames('component-883', className, mode === Mode883.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode883.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2650 id={id + '-2650'} depth={depth + 1} onSelect={onSelect} />
        <Component2651 id={id + '-2651'} depth={depth + 1} onSelect={onSelect} />
        <Component2652 id={id + '-2652'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

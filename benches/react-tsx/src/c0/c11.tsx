import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component34 } from './c34';
import { Component35 } from './c35';
import { Component36 } from './c36';

interface Item11<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode11 { Compact, Expanded, Hidden }

export interface Component11Props extends BaseProps {
  label?: string;
  initialMode?: Mode11;
  children?: ReactNode;
}

function computeItems11(seed: number, size: number): Item11[] {
  const items: Item11[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 488) % 997 });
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

export function Component11({ id, depth, className, onSelect, label = 'Component 11', initialMode = Mode11.Compact }: Component11Props) {
  const [mode, setMode] = useState<Mode11>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems11(488, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode11.Compact ? Mode11.Expanded : Mode11.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode11.Hidden) return null;

  return (
    <section className={classNames('component-11', className, mode === Mode11.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode11.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component34 id={id + '-34'} depth={depth + 1} onSelect={onSelect} />
        <Component35 id={id + '-35'} depth={depth + 1} onSelect={onSelect} />
        <Component36 id={id + '-36'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

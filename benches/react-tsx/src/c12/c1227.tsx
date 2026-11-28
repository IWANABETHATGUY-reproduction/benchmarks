import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3682 } from '../c36/c3682';
import { Component3683 } from '../c36/c3683';
import { Component3684 } from '../c36/c3684';

interface Item1227<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1227 { Compact, Expanded, Hidden }

export interface Component1227Props extends BaseProps {
  label?: string;
  initialMode?: Mode1227;
  children?: ReactNode;
}

function computeItems1227(seed: number, size: number): Item1227[] {
  const items: Item1227[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 136) % 997 });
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

export function Component1227({ id, depth, className, onSelect, label = 'Component 1227', initialMode = Mode1227.Compact }: Component1227Props) {
  const [mode, setMode] = useState<Mode1227>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1227(136, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1227.Compact ? Mode1227.Expanded : Mode1227.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1227.Hidden) return null;

  return (
    <section className={classNames('component-1227', className, mode === Mode1227.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1227.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3682 id={id + '-3682'} depth={depth + 1} onSelect={onSelect} />
        <Component3683 id={id + '-3683'} depth={depth + 1} onSelect={onSelect} />
        <Component3684 id={id + '-3684'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

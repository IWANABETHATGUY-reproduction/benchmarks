import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component10 } from './c10';
import { Component11 } from './c11';
import { Component12 } from './c12';

interface Item3<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode3 { Compact, Expanded, Hidden }

export interface Component3Props extends BaseProps {
  label?: string;
  initialMode?: Mode3;
  children?: ReactNode;
}

function computeItems3(seed: number, size: number): Item3[] {
  const items: Item3[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 981) % 997 });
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

export function Component3({ id, depth, className, onSelect, label = 'Component 3', initialMode = Mode3.Compact }: Component3Props) {
  const [mode, setMode] = useState<Mode3>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems3(981, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode3.Compact ? Mode3.Expanded : Mode3.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode3.Hidden) return null;

  return (
    <section className={classNames('component-3', className, mode === Mode3.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode3.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component10 id={id + '-10'} depth={depth + 1} onSelect={onSelect} />
        <Component11 id={id + '-11'} depth={depth + 1} onSelect={onSelect} />
        <Component12 id={id + '-12'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

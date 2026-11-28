import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3982 } from '../c39/c3982';
import { Component3983 } from '../c39/c3983';
import { Component3984 } from '../c39/c3984';

interface Item1327<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1327 { Compact, Expanded, Hidden }

export interface Component1327Props extends BaseProps {
  label?: string;
  initialMode?: Mode1327;
  children?: ReactNode;
}

function computeItems1327(seed: number, size: number): Item1327[] {
  const items: Item1327[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 435) % 997 });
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

export function Component1327({ id, depth, className, onSelect, label = 'Component 1327', initialMode = Mode1327.Compact }: Component1327Props) {
  const [mode, setMode] = useState<Mode1327>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1327(435, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1327.Compact ? Mode1327.Expanded : Mode1327.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1327.Hidden) return null;

  return (
    <section className={classNames('component-1327', className, mode === Mode1327.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1327.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3982 id={id + '-3982'} depth={depth + 1} onSelect={onSelect} />
        <Component3983 id={id + '-3983'} depth={depth + 1} onSelect={onSelect} />
        <Component3984 id={id + '-3984'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

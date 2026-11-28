import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3973 } from '../c39/c3973';
import { Component3974 } from '../c39/c3974';
import { Component3975 } from '../c39/c3975';

interface Item1324<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1324 { Compact, Expanded, Hidden }

export interface Component1324Props extends BaseProps {
  label?: string;
  initialMode?: Mode1324;
  children?: ReactNode;
}

function computeItems1324(seed: number, size: number): Item1324[] {
  const items: Item1324[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 611) % 997 });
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

export function Component1324({ id, depth, className, onSelect, label = 'Component 1324', initialMode = Mode1324.Compact }: Component1324Props) {
  const [mode, setMode] = useState<Mode1324>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1324(611, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1324.Compact ? Mode1324.Expanded : Mode1324.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1324.Hidden) return null;

  return (
    <section className={classNames('component-1324', className, mode === Mode1324.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1324.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3973 id={id + '-3973'} depth={depth + 1} onSelect={onSelect} />
        <Component3974 id={id + '-3974'} depth={depth + 1} onSelect={onSelect} />
        <Component3975 id={id + '-3975'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

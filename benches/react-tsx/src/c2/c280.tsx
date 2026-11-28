import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component841 } from '../c8/c841';
import { Component842 } from '../c8/c842';
import { Component843 } from '../c8/c843';

interface Item280<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode280 { Compact, Expanded, Hidden }

export interface Component280Props extends BaseProps {
  label?: string;
  initialMode?: Mode280;
  children?: ReactNode;
}

function computeItems280(seed: number, size: number): Item280[] {
  const items: Item280[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 327) % 997 });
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

export function Component280({ id, depth, className, onSelect, label = 'Component 280', initialMode = Mode280.Compact }: Component280Props) {
  const [mode, setMode] = useState<Mode280>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems280(327, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode280.Compact ? Mode280.Expanded : Mode280.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode280.Hidden) return null;

  return (
    <section className={classNames('component-280', className, mode === Mode280.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode280.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component841 id={id + '-841'} depth={depth + 1} onSelect={onSelect} />
        <Component842 id={id + '-842'} depth={depth + 1} onSelect={onSelect} />
        <Component843 id={id + '-843'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

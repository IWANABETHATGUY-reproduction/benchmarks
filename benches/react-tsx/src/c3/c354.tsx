import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1063 } from '../c10/c1063';
import { Component1064 } from '../c10/c1064';
import { Component1065 } from '../c10/c1065';

interface Item354<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode354 { Compact, Expanded, Hidden }

export interface Component354Props extends BaseProps {
  label?: string;
  initialMode?: Mode354;
  children?: ReactNode;
}

function computeItems354(seed: number, size: number): Item354[] {
  const items: Item354[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 795) % 997 });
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

export function Component354({ id, depth, className, onSelect, label = 'Component 354', initialMode = Mode354.Compact }: Component354Props) {
  const [mode, setMode] = useState<Mode354>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems354(795, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode354.Compact ? Mode354.Expanded : Mode354.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode354.Hidden) return null;

  return (
    <section className={classNames('component-354', className, mode === Mode354.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode354.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1063 id={id + '-1063'} depth={depth + 1} onSelect={onSelect} />
        <Component1064 id={id + '-1064'} depth={depth + 1} onSelect={onSelect} />
        <Component1065 id={id + '-1065'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1912 } from '../c19/c1912';
import { Component1913 } from '../c19/c1913';
import { Component1914 } from '../c19/c1914';

interface Item637<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode637 { Compact, Expanded, Hidden }

export interface Component637Props extends BaseProps {
  label?: string;
  initialMode?: Mode637;
  children?: ReactNode;
}

function computeItems637(seed: number, size: number): Item637[] {
  const items: Item637[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 746) % 997 });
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

export function Component637({ id, depth, className, onSelect, label = 'Component 637', initialMode = Mode637.Compact }: Component637Props) {
  const [mode, setMode] = useState<Mode637>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems637(746, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode637.Compact ? Mode637.Expanded : Mode637.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode637.Hidden) return null;

  return (
    <section className={classNames('component-637', className, mode === Mode637.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode637.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1912 id={id + '-1912'} depth={depth + 1} onSelect={onSelect} />
        <Component1913 id={id + '-1913'} depth={depth + 1} onSelect={onSelect} />
        <Component1914 id={id + '-1914'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

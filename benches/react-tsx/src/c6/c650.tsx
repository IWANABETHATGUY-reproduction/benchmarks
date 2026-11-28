import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1951 } from '../c19/c1951';
import { Component1952 } from '../c19/c1952';
import { Component1953 } from '../c19/c1953';

interface Item650<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode650 { Compact, Expanded, Hidden }

export interface Component650Props extends BaseProps {
  label?: string;
  initialMode?: Mode650;
  children?: ReactNode;
}

function computeItems650(seed: number, size: number): Item650[] {
  const items: Item650[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 140) % 997 });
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

export function Component650({ id, depth, className, onSelect, label = 'Component 650', initialMode = Mode650.Compact }: Component650Props) {
  const [mode, setMode] = useState<Mode650>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems650(140, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode650.Compact ? Mode650.Expanded : Mode650.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode650.Hidden) return null;

  return (
    <section className={classNames('component-650', className, mode === Mode650.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode650.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1951 id={id + '-1951'} depth={depth + 1} onSelect={onSelect} />
        <Component1952 id={id + '-1952'} depth={depth + 1} onSelect={onSelect} />
        <Component1953 id={id + '-1953'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

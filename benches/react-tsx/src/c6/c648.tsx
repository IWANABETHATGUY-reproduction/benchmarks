import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1945 } from '../c19/c1945';
import { Component1946 } from '../c19/c1946';
import { Component1947 } from '../c19/c1947';

interface Item648<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode648 { Compact, Expanded, Hidden }

export interface Component648Props extends BaseProps {
  label?: string;
  initialMode?: Mode648;
  children?: ReactNode;
}

function computeItems648(seed: number, size: number): Item648[] {
  const items: Item648[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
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

export function Component648({ id, depth, className, onSelect, label = 'Component 648', initialMode = Mode648.Compact }: Component648Props) {
  const [mode, setMode] = useState<Mode648>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems648(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode648.Compact ? Mode648.Expanded : Mode648.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode648.Hidden) return null;

  return (
    <section className={classNames('component-648', className, mode === Mode648.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode648.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1945 id={id + '-1945'} depth={depth + 1} onSelect={onSelect} />
        <Component1946 id={id + '-1946'} depth={depth + 1} onSelect={onSelect} />
        <Component1947 id={id + '-1947'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

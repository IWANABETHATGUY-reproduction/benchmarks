import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1927 } from '../c19/c1927';
import { Component1928 } from '../c19/c1928';
import { Component1929 } from '../c19/c1929';

interface Item642<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode642 { Compact, Expanded, Hidden }

export interface Component642Props extends BaseProps {
  label?: string;
  initialMode?: Mode642;
  children?: ReactNode;
}

function computeItems642(seed: number, size: number): Item642[] {
  const items: Item642[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 333) % 997 });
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

export function Component642({ id, depth, className, onSelect, label = 'Component 642', initialMode = Mode642.Compact }: Component642Props) {
  const [mode, setMode] = useState<Mode642>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems642(333, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode642.Compact ? Mode642.Expanded : Mode642.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode642.Hidden) return null;

  return (
    <section className={classNames('component-642', className, mode === Mode642.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode642.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1927 id={id + '-1927'} depth={depth + 1} onSelect={onSelect} />
        <Component1928 id={id + '-1928'} depth={depth + 1} onSelect={onSelect} />
        <Component1929 id={id + '-1929'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

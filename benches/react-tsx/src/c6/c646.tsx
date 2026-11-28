import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1939 } from '../c19/c1939';
import { Component1940 } from '../c19/c1940';
import { Component1941 } from '../c19/c1941';

interface Item646<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode646 { Compact, Expanded, Hidden }

export interface Component646Props extends BaseProps {
  label?: string;
  initialMode?: Mode646;
  children?: ReactNode;
}

function computeItems646(seed: number, size: number): Item646[] {
  const items: Item646[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 63) % 997 });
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

export function Component646({ id, depth, className, onSelect, label = 'Component 646', initialMode = Mode646.Compact }: Component646Props) {
  const [mode, setMode] = useState<Mode646>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems646(63, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode646.Compact ? Mode646.Expanded : Mode646.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode646.Hidden) return null;

  return (
    <section className={classNames('component-646', className, mode === Mode646.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode646.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1939 id={id + '-1939'} depth={depth + 1} onSelect={onSelect} />
        <Component1940 id={id + '-1940'} depth={depth + 1} onSelect={onSelect} />
        <Component1941 id={id + '-1941'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

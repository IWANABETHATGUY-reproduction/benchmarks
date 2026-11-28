import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2440 } from '../c24/c2440';
import { Component2441 } from '../c24/c2441';
import { Component2442 } from '../c24/c2442';

interface Item813<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode813 { Compact, Expanded, Hidden }

export interface Component813Props extends BaseProps {
  label?: string;
  initialMode?: Mode813;
  children?: ReactNode;
}

function computeItems813(seed: number, size: number): Item813[] {
  const items: Item813[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 976) % 997 });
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

export function Component813({ id, depth, className, onSelect, label = 'Component 813', initialMode = Mode813.Compact }: Component813Props) {
  const [mode, setMode] = useState<Mode813>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems813(976, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode813.Compact ? Mode813.Expanded : Mode813.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode813.Hidden) return null;

  return (
    <section className={classNames('component-813', className, mode === Mode813.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode813.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2440 id={id + '-2440'} depth={depth + 1} onSelect={onSelect} />
        <Component2441 id={id + '-2441'} depth={depth + 1} onSelect={onSelect} />
        <Component2442 id={id + '-2442'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

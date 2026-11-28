import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3076 } from '../c30/c3076';
import { Component3077 } from '../c30/c3077';
import { Component3078 } from '../c30/c3078';

interface Item1025<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1025 { Compact, Expanded, Hidden }

export interface Component1025Props extends BaseProps {
  label?: string;
  initialMode?: Mode1025;
  children?: ReactNode;
}

function computeItems1025(seed: number, size: number): Item1025[] {
  const items: Item1025[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 824) % 997 });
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

export function Component1025({ id, depth, className, onSelect, label = 'Component 1025', initialMode = Mode1025.Compact }: Component1025Props) {
  const [mode, setMode] = useState<Mode1025>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1025(824, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1025.Compact ? Mode1025.Expanded : Mode1025.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1025.Hidden) return null;

  return (
    <section className={classNames('component-1025', className, mode === Mode1025.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1025.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3076 id={id + '-3076'} depth={depth + 1} onSelect={onSelect} />
        <Component3077 id={id + '-3077'} depth={depth + 1} onSelect={onSelect} />
        <Component3078 id={id + '-3078'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

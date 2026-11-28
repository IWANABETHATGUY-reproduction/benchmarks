import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2959 } from '../c29/c2959';
import { Component2960 } from '../c29/c2960';
import { Component2961 } from '../c29/c2961';

interface Item986<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode986 { Compact, Expanded, Hidden }

export interface Component986Props extends BaseProps {
  label?: string;
  initialMode?: Mode986;
  children?: ReactNode;
}

function computeItems986(seed: number, size: number): Item986[] {
  const items: Item986[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 999) % 997 });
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

export function Component986({ id, depth, className, onSelect, label = 'Component 986', initialMode = Mode986.Compact }: Component986Props) {
  const [mode, setMode] = useState<Mode986>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems986(999, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode986.Compact ? Mode986.Expanded : Mode986.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode986.Hidden) return null;

  return (
    <section className={classNames('component-986', className, mode === Mode986.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode986.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2959 id={id + '-2959'} depth={depth + 1} onSelect={onSelect} />
        <Component2960 id={id + '-2960'} depth={depth + 1} onSelect={onSelect} />
        <Component2961 id={id + '-2961'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

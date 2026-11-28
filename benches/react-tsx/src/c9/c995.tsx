import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2986 } from '../c29/c2986';
import { Component2987 } from '../c29/c2987';
import { Component2988 } from '../c29/c2988';

interface Item995<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode995 { Compact, Expanded, Hidden }

export interface Component995Props extends BaseProps {
  label?: string;
  initialMode?: Mode995;
  children?: ReactNode;
}

function computeItems995(seed: number, size: number): Item995[] {
  const items: Item995[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 511) % 997 });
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

export function Component995({ id, depth, className, onSelect, label = 'Component 995', initialMode = Mode995.Compact }: Component995Props) {
  const [mode, setMode] = useState<Mode995>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems995(511, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode995.Compact ? Mode995.Expanded : Mode995.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode995.Hidden) return null;

  return (
    <section className={classNames('component-995', className, mode === Mode995.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode995.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2986 id={id + '-2986'} depth={depth + 1} onSelect={onSelect} />
        <Component2987 id={id + '-2987'} depth={depth + 1} onSelect={onSelect} />
        <Component2988 id={id + '-2988'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2365 } from '../c23/c2365';
import { Component2366 } from '../c23/c2366';
import { Component2367 } from '../c23/c2367';

interface Item788<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode788 { Compact, Expanded, Hidden }

export interface Component788Props extends BaseProps {
  label?: string;
  initialMode?: Mode788;
  children?: ReactNode;
}

function computeItems788(seed: number, size: number): Item788[] {
  const items: Item788[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 686) % 997 });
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

export function Component788({ id, depth, className, onSelect, label = 'Component 788', initialMode = Mode788.Compact }: Component788Props) {
  const [mode, setMode] = useState<Mode788>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems788(686, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode788.Compact ? Mode788.Expanded : Mode788.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode788.Hidden) return null;

  return (
    <section className={classNames('component-788', className, mode === Mode788.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode788.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2365 id={id + '-2365'} depth={depth + 1} onSelect={onSelect} />
        <Component2366 id={id + '-2366'} depth={depth + 1} onSelect={onSelect} />
        <Component2367 id={id + '-2367'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

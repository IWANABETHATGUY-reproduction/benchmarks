import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2953 } from '../c29/c2953';
import { Component2954 } from '../c29/c2954';
import { Component2955 } from '../c29/c2955';

interface Item984<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode984 { Compact, Expanded, Hidden }

export interface Component984Props extends BaseProps {
  label?: string;
  initialMode?: Mode984;
  children?: ReactNode;
}

function computeItems984(seed: number, size: number): Item984[] {
  const items: Item984[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 48) % 997 });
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

export function Component984({ id, depth, className, onSelect, label = 'Component 984', initialMode = Mode984.Compact }: Component984Props) {
  const [mode, setMode] = useState<Mode984>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems984(48, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode984.Compact ? Mode984.Expanded : Mode984.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode984.Hidden) return null;

  return (
    <section className={classNames('component-984', className, mode === Mode984.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode984.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2953 id={id + '-2953'} depth={depth + 1} onSelect={onSelect} />
        <Component2954 id={id + '-2954'} depth={depth + 1} onSelect={onSelect} />
        <Component2955 id={id + '-2955'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

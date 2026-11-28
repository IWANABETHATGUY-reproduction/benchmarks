import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2497 } from '../c24/c2497';
import { Component2498 } from '../c24/c2498';
import { Component2499 } from '../c24/c2499';

interface Item832<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode832 { Compact, Expanded, Hidden }

export interface Component832Props extends BaseProps {
  label?: string;
  initialMode?: Mode832;
  children?: ReactNode;
}

function computeItems832(seed: number, size: number): Item832[] {
  const items: Item832[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 589) % 997 });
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

export function Component832({ id, depth, className, onSelect, label = 'Component 832', initialMode = Mode832.Compact }: Component832Props) {
  const [mode, setMode] = useState<Mode832>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems832(589, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode832.Compact ? Mode832.Expanded : Mode832.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode832.Hidden) return null;

  return (
    <section className={classNames('component-832', className, mode === Mode832.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode832.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2497 id={id + '-2497'} depth={depth + 1} onSelect={onSelect} />
        <Component2498 id={id + '-2498'} depth={depth + 1} onSelect={onSelect} />
        <Component2499 id={id + '-2499'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

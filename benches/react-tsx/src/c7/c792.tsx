import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2377 } from '../c23/c2377';
import { Component2378 } from '../c23/c2378';
import { Component2379 } from '../c23/c2379';

interface Item792<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode792 { Compact, Expanded, Hidden }

export interface Component792Props extends BaseProps {
  label?: string;
  initialMode?: Mode792;
  children?: ReactNode;
}

function computeItems792(seed: number, size: number): Item792[] {
  const items: Item792[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 715) % 997 });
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

export function Component792({ id, depth, className, onSelect, label = 'Component 792', initialMode = Mode792.Compact }: Component792Props) {
  const [mode, setMode] = useState<Mode792>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems792(715, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode792.Compact ? Mode792.Expanded : Mode792.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode792.Hidden) return null;

  return (
    <section className={classNames('component-792', className, mode === Mode792.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode792.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2377 id={id + '-2377'} depth={depth + 1} onSelect={onSelect} />
        <Component2378 id={id + '-2378'} depth={depth + 1} onSelect={onSelect} />
        <Component2379 id={id + '-2379'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

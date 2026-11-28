import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2656 } from '../c26/c2656';
import { Component2657 } from '../c26/c2657';
import { Component2658 } from '../c26/c2658';

interface Item885<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode885 { Compact, Expanded, Hidden }

export interface Component885Props extends BaseProps {
  label?: string;
  initialMode?: Mode885;
  children?: ReactNode;
}

function computeItems885(seed: number, size: number): Item885[] {
  const items: Item885[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 904) % 997 });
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

export function Component885({ id, depth, className, onSelect, label = 'Component 885', initialMode = Mode885.Compact }: Component885Props) {
  const [mode, setMode] = useState<Mode885>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems885(904, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode885.Compact ? Mode885.Expanded : Mode885.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode885.Hidden) return null;

  return (
    <section className={classNames('component-885', className, mode === Mode885.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode885.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2656 id={id + '-2656'} depth={depth + 1} onSelect={onSelect} />
        <Component2657 id={id + '-2657'} depth={depth + 1} onSelect={onSelect} />
        <Component2658 id={id + '-2658'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

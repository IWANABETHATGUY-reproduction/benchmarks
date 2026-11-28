import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2428 } from '../c24/c2428';
import { Component2429 } from '../c24/c2429';
import { Component2430 } from '../c24/c2430';

interface Item809<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode809 { Compact, Expanded, Hidden }

export interface Component809Props extends BaseProps {
  label?: string;
  initialMode?: Mode809;
  children?: ReactNode;
}

function computeItems809(seed: number, size: number): Item809[] {
  const items: Item809[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 466) % 997 });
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

export function Component809({ id, depth, className, onSelect, label = 'Component 809', initialMode = Mode809.Compact }: Component809Props) {
  const [mode, setMode] = useState<Mode809>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems809(466, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode809.Compact ? Mode809.Expanded : Mode809.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode809.Hidden) return null;

  return (
    <section className={classNames('component-809', className, mode === Mode809.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode809.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2428 id={id + '-2428'} depth={depth + 1} onSelect={onSelect} />
        <Component2429 id={id + '-2429'} depth={depth + 1} onSelect={onSelect} />
        <Component2430 id={id + '-2430'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

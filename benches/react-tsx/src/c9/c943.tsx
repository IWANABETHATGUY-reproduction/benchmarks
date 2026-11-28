import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2830 } from '../c28/c2830';
import { Component2831 } from '../c28/c2831';
import { Component2832 } from '../c28/c2832';

interface Item943<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode943 { Compact, Expanded, Hidden }

export interface Component943Props extends BaseProps {
  label?: string;
  initialMode?: Mode943;
  children?: ReactNode;
}

function computeItems943(seed: number, size: number): Item943[] {
  const items: Item943[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 403) % 997 });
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

export function Component943({ id, depth, className, onSelect, label = 'Component 943', initialMode = Mode943.Compact }: Component943Props) {
  const [mode, setMode] = useState<Mode943>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems943(403, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode943.Compact ? Mode943.Expanded : Mode943.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode943.Hidden) return null;

  return (
    <section className={classNames('component-943', className, mode === Mode943.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode943.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2830 id={id + '-2830'} depth={depth + 1} onSelect={onSelect} />
        <Component2831 id={id + '-2831'} depth={depth + 1} onSelect={onSelect} />
        <Component2832 id={id + '-2832'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

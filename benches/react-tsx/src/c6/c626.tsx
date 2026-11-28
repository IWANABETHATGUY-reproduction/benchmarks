import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1879 } from '../c18/c1879';
import { Component1880 } from '../c18/c1880';
import { Component1881 } from '../c18/c1881';

interface Item626<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode626 { Compact, Expanded, Hidden }

export interface Component626Props extends BaseProps {
  label?: string;
  initialMode?: Mode626;
  children?: ReactNode;
}

function computeItems626(seed: number, size: number): Item626[] {
  const items: Item626[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 100) % 997 });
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

export function Component626({ id, depth, className, onSelect, label = 'Component 626', initialMode = Mode626.Compact }: Component626Props) {
  const [mode, setMode] = useState<Mode626>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems626(100, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode626.Compact ? Mode626.Expanded : Mode626.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode626.Hidden) return null;

  return (
    <section className={classNames('component-626', className, mode === Mode626.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode626.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1879 id={id + '-1879'} depth={depth + 1} onSelect={onSelect} />
        <Component1880 id={id + '-1880'} depth={depth + 1} onSelect={onSelect} />
        <Component1881 id={id + '-1881'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

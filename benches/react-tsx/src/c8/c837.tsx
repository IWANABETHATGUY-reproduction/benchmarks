import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2512 } from '../c25/c2512';
import { Component2513 } from '../c25/c2513';
import { Component2514 } from '../c25/c2514';

interface Item837<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode837 { Compact, Expanded, Hidden }

export interface Component837Props extends BaseProps {
  label?: string;
  initialMode?: Mode837;
  children?: ReactNode;
}

function computeItems837(seed: number, size: number): Item837[] {
  const items: Item837[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 914) % 997 });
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

export function Component837({ id, depth, className, onSelect, label = 'Component 837', initialMode = Mode837.Compact }: Component837Props) {
  const [mode, setMode] = useState<Mode837>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems837(914, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode837.Compact ? Mode837.Expanded : Mode837.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode837.Hidden) return null;

  return (
    <section className={classNames('component-837', className, mode === Mode837.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode837.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2512 id={id + '-2512'} depth={depth + 1} onSelect={onSelect} />
        <Component2513 id={id + '-2513'} depth={depth + 1} onSelect={onSelect} />
        <Component2514 id={id + '-2514'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2083 } from '../c20/c2083';
import { Component2084 } from '../c20/c2084';
import { Component2085 } from '../c20/c2085';

interface Item694<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode694 { Compact, Expanded, Hidden }

export interface Component694Props extends BaseProps {
  label?: string;
  initialMode?: Mode694;
  children?: ReactNode;
}

function computeItems694(seed: number, size: number): Item694[] {
  const items: Item694[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 504) % 997 });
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

export function Component694({ id, depth, className, onSelect, label = 'Component 694', initialMode = Mode694.Compact }: Component694Props) {
  const [mode, setMode] = useState<Mode694>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems694(504, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode694.Compact ? Mode694.Expanded : Mode694.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode694.Hidden) return null;

  return (
    <section className={classNames('component-694', className, mode === Mode694.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode694.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2083 id={id + '-2083'} depth={depth + 1} onSelect={onSelect} />
        <Component2084 id={id + '-2084'} depth={depth + 1} onSelect={onSelect} />
        <Component2085 id={id + '-2085'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

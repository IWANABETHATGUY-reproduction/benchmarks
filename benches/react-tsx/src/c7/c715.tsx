import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2146 } from '../c21/c2146';
import { Component2147 } from '../c21/c2147';
import { Component2148 } from '../c21/c2148';

interface Item715<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode715 { Compact, Expanded, Hidden }

export interface Component715Props extends BaseProps {
  label?: string;
  initialMode?: Mode715;
  children?: ReactNode;
}

function computeItems715(seed: number, size: number): Item715[] {
  const items: Item715[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 740) % 997 });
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

export function Component715({ id, depth, className, onSelect, label = 'Component 715', initialMode = Mode715.Compact }: Component715Props) {
  const [mode, setMode] = useState<Mode715>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems715(740, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode715.Compact ? Mode715.Expanded : Mode715.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode715.Hidden) return null;

  return (
    <section className={classNames('component-715', className, mode === Mode715.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode715.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2146 id={id + '-2146'} depth={depth + 1} onSelect={onSelect} />
        <Component2147 id={id + '-2147'} depth={depth + 1} onSelect={onSelect} />
        <Component2148 id={id + '-2148'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

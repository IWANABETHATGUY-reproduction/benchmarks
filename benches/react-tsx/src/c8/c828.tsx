import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2485 } from '../c24/c2485';
import { Component2486 } from '../c24/c2486';
import { Component2487 } from '../c24/c2487';

interface Item828<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode828 { Compact, Expanded, Hidden }

export interface Component828Props extends BaseProps {
  label?: string;
  initialMode?: Mode828;
  children?: ReactNode;
}

function computeItems828(seed: number, size: number): Item828[] {
  const items: Item828[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 993) % 997 });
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

export function Component828({ id, depth, className, onSelect, label = 'Component 828', initialMode = Mode828.Compact }: Component828Props) {
  const [mode, setMode] = useState<Mode828>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems828(993, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode828.Compact ? Mode828.Expanded : Mode828.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode828.Hidden) return null;

  return (
    <section className={classNames('component-828', className, mode === Mode828.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode828.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2485 id={id + '-2485'} depth={depth + 1} onSelect={onSelect} />
        <Component2486 id={id + '-2486'} depth={depth + 1} onSelect={onSelect} />
        <Component2487 id={id + '-2487'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3340 } from '../c33/c3340';
import { Component3341 } from '../c33/c3341';
import { Component3342 } from '../c33/c3342';

interface Item1113<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1113 { Compact, Expanded, Hidden }

export interface Component1113Props extends BaseProps {
  label?: string;
  initialMode?: Mode1113;
  children?: ReactNode;
}

function computeItems1113(seed: number, size: number): Item1113[] {
  const items: Item1113[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 407) % 997 });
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

export function Component1113({ id, depth, className, onSelect, label = 'Component 1113', initialMode = Mode1113.Compact }: Component1113Props) {
  const [mode, setMode] = useState<Mode1113>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1113(407, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1113.Compact ? Mode1113.Expanded : Mode1113.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1113.Hidden) return null;

  return (
    <section className={classNames('component-1113', className, mode === Mode1113.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1113.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3340 id={id + '-3340'} depth={depth + 1} onSelect={onSelect} />
        <Component3341 id={id + '-3341'} depth={depth + 1} onSelect={onSelect} />
        <Component3342 id={id + '-3342'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

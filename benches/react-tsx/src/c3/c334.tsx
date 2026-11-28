import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1003 } from '../c10/c1003';
import { Component1004 } from '../c10/c1004';
import { Component1005 } from '../c10/c1005';

interface Item334<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode334 { Compact, Expanded, Hidden }

export interface Component334Props extends BaseProps {
  label?: string;
  initialMode?: Mode334;
  children?: ReactNode;
}

function computeItems334(seed: number, size: number): Item334[] {
  const items: Item334[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 101) % 997 });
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

export function Component334({ id, depth, className, onSelect, label = 'Component 334', initialMode = Mode334.Compact }: Component334Props) {
  const [mode, setMode] = useState<Mode334>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems334(101, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode334.Compact ? Mode334.Expanded : Mode334.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode334.Hidden) return null;

  return (
    <section className={classNames('component-334', className, mode === Mode334.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode334.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1003 id={id + '-1003'} depth={depth + 1} onSelect={onSelect} />
        <Component1004 id={id + '-1004'} depth={depth + 1} onSelect={onSelect} />
        <Component1005 id={id + '-1005'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

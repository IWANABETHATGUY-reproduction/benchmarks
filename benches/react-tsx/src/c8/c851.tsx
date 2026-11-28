import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2554 } from '../c25/c2554';
import { Component2555 } from '../c25/c2555';
import { Component2556 } from '../c25/c2556';

interface Item851<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode851 { Compact, Expanded, Hidden }

export interface Component851Props extends BaseProps {
  label?: string;
  initialMode?: Mode851;
  children?: ReactNode;
}

function computeItems851(seed: number, size: number): Item851[] {
  const items: Item851[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 587) % 997 });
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

export function Component851({ id, depth, className, onSelect, label = 'Component 851', initialMode = Mode851.Compact }: Component851Props) {
  const [mode, setMode] = useState<Mode851>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems851(587, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode851.Compact ? Mode851.Expanded : Mode851.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode851.Hidden) return null;

  return (
    <section className={classNames('component-851', className, mode === Mode851.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode851.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2554 id={id + '-2554'} depth={depth + 1} onSelect={onSelect} />
        <Component2555 id={id + '-2555'} depth={depth + 1} onSelect={onSelect} />
        <Component2556 id={id + '-2556'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

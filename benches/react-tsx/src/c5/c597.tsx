import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1792 } from '../c17/c1792';
import { Component1793 } from '../c17/c1793';
import { Component1794 } from '../c17/c1794';

interface Item597<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode597 { Compact, Expanded, Hidden }

export interface Component597Props extends BaseProps {
  label?: string;
  initialMode?: Mode597;
  children?: ReactNode;
}

function computeItems597(seed: number, size: number): Item597[] {
  const items: Item597[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 974) % 997 });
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

export function Component597({ id, depth, className, onSelect, label = 'Component 597', initialMode = Mode597.Compact }: Component597Props) {
  const [mode, setMode] = useState<Mode597>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems597(974, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode597.Compact ? Mode597.Expanded : Mode597.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode597.Hidden) return null;

  return (
    <section className={classNames('component-597', className, mode === Mode597.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode597.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1792 id={id + '-1792'} depth={depth + 1} onSelect={onSelect} />
        <Component1793 id={id + '-1793'} depth={depth + 1} onSelect={onSelect} />
        <Component1794 id={id + '-1794'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

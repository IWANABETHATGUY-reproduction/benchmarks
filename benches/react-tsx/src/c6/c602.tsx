import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1807 } from '../c18/c1807';
import { Component1808 } from '../c18/c1808';
import { Component1809 } from '../c18/c1809';

interface Item602<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode602 { Compact, Expanded, Hidden }

export interface Component602Props extends BaseProps {
  label?: string;
  initialMode?: Mode602;
  children?: ReactNode;
}

function computeItems602(seed: number, size: number): Item602[] {
  const items: Item602[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 63) % 997 });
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

export function Component602({ id, depth, className, onSelect, label = 'Component 602', initialMode = Mode602.Compact }: Component602Props) {
  const [mode, setMode] = useState<Mode602>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems602(63, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode602.Compact ? Mode602.Expanded : Mode602.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode602.Hidden) return null;

  return (
    <section className={classNames('component-602', className, mode === Mode602.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode602.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1807 id={id + '-1807'} depth={depth + 1} onSelect={onSelect} />
        <Component1808 id={id + '-1808'} depth={depth + 1} onSelect={onSelect} />
        <Component1809 id={id + '-1809'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

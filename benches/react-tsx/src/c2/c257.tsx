import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component772 } from '../c7/c772';
import { Component773 } from '../c7/c773';
import { Component774 } from '../c7/c774';

interface Item257<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode257 { Compact, Expanded, Hidden }

export interface Component257Props extends BaseProps {
  label?: string;
  initialMode?: Mode257;
  children?: ReactNode;
}

function computeItems257(seed: number, size: number): Item257[] {
  const items: Item257[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 33) % 997 });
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

export function Component257({ id, depth, className, onSelect, label = 'Component 257', initialMode = Mode257.Compact }: Component257Props) {
  const [mode, setMode] = useState<Mode257>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems257(33, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode257.Compact ? Mode257.Expanded : Mode257.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode257.Hidden) return null;

  return (
    <section className={classNames('component-257', className, mode === Mode257.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode257.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component772 id={id + '-772'} depth={depth + 1} onSelect={onSelect} />
        <Component773 id={id + '-773'} depth={depth + 1} onSelect={onSelect} />
        <Component774 id={id + '-774'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

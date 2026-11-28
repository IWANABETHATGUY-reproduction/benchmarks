import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3772 } from '../c37/c3772';
import { Component3773 } from '../c37/c3773';
import { Component3774 } from '../c37/c3774';

interface Item1257<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1257 { Compact, Expanded, Hidden }

export interface Component1257Props extends BaseProps {
  label?: string;
  initialMode?: Mode1257;
  children?: ReactNode;
}

function computeItems1257(seed: number, size: number): Item1257[] {
  const items: Item1257[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 308) % 997 });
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

export function Component1257({ id, depth, className, onSelect, label = 'Component 1257', initialMode = Mode1257.Compact }: Component1257Props) {
  const [mode, setMode] = useState<Mode1257>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1257(308, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1257.Compact ? Mode1257.Expanded : Mode1257.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1257.Hidden) return null;

  return (
    <section className={classNames('component-1257', className, mode === Mode1257.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1257.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3772 id={id + '-3772'} depth={depth + 1} onSelect={onSelect} />
        <Component3773 id={id + '-3773'} depth={depth + 1} onSelect={onSelect} />
        <Component3774 id={id + '-3774'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

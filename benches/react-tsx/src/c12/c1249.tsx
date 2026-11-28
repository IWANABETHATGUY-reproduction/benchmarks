import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3748 } from '../c37/c3748';
import { Component3749 } from '../c37/c3749';
import { Component3750 } from '../c37/c3750';

interface Item1249<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1249 { Compact, Expanded, Hidden }

export interface Component1249Props extends BaseProps {
  label?: string;
  initialMode?: Mode1249;
  children?: ReactNode;
}

function computeItems1249(seed: number, size: number): Item1249[] {
  const items: Item1249[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 188) % 997 });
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

export function Component1249({ id, depth, className, onSelect, label = 'Component 1249', initialMode = Mode1249.Compact }: Component1249Props) {
  const [mode, setMode] = useState<Mode1249>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1249(188, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1249.Compact ? Mode1249.Expanded : Mode1249.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1249.Hidden) return null;

  return (
    <section className={classNames('component-1249', className, mode === Mode1249.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1249.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3748 id={id + '-3748'} depth={depth + 1} onSelect={onSelect} />
        <Component3749 id={id + '-3749'} depth={depth + 1} onSelect={onSelect} />
        <Component3750 id={id + '-3750'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

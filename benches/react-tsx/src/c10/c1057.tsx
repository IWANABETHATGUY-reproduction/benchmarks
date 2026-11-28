import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3172 } from '../c31/c3172';
import { Component3173 } from '../c31/c3173';
import { Component3174 } from '../c31/c3174';

interface Item1057<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1057 { Compact, Expanded, Hidden }

export interface Component1057Props extends BaseProps {
  label?: string;
  initialMode?: Mode1057;
  children?: ReactNode;
}

function computeItems1057(seed: number, size: number): Item1057[] {
  const items: Item1057[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 807) % 997 });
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

export function Component1057({ id, depth, className, onSelect, label = 'Component 1057', initialMode = Mode1057.Compact }: Component1057Props) {
  const [mode, setMode] = useState<Mode1057>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1057(807, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1057.Compact ? Mode1057.Expanded : Mode1057.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1057.Hidden) return null;

  return (
    <section className={classNames('component-1057', className, mode === Mode1057.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1057.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3172 id={id + '-3172'} depth={depth + 1} onSelect={onSelect} />
        <Component3173 id={id + '-3173'} depth={depth + 1} onSelect={onSelect} />
        <Component3174 id={id + '-3174'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

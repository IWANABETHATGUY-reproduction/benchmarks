import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4999 } from '../c49/c4999';

interface Item1666<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1666 { Compact, Expanded, Hidden }

export interface Component1666Props extends BaseProps {
  label?: string;
  initialMode?: Mode1666;
  children?: ReactNode;
}

function computeItems1666(seed: number, size: number): Item1666[] {
  const items: Item1666[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 339) % 997 });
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

export function Component1666({ id, depth, className, onSelect, label = 'Component 1666', initialMode = Mode1666.Compact }: Component1666Props) {
  const [mode, setMode] = useState<Mode1666>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1666(339, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1666.Compact ? Mode1666.Expanded : Mode1666.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1666.Hidden) return null;

  return (
    <section className={classNames('component-1666', className, mode === Mode1666.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1666.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4999 id={id + '-4999'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

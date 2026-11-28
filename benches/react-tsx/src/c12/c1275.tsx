import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3826 } from '../c38/c3826';
import { Component3827 } from '../c38/c3827';
import { Component3828 } from '../c38/c3828';

interface Item1275<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1275 { Compact, Expanded, Hidden }

export interface Component1275Props extends BaseProps {
  label?: string;
  initialMode?: Mode1275;
  children?: ReactNode;
}

function computeItems1275(seed: number, size: number): Item1275[] {
  const items: Item1275[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 493) % 997 });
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

export function Component1275({ id, depth, className, onSelect, label = 'Component 1275', initialMode = Mode1275.Compact }: Component1275Props) {
  const [mode, setMode] = useState<Mode1275>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1275(493, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1275.Compact ? Mode1275.Expanded : Mode1275.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1275.Hidden) return null;

  return (
    <section className={classNames('component-1275', className, mode === Mode1275.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1275.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3826 id={id + '-3826'} depth={depth + 1} onSelect={onSelect} />
        <Component3827 id={id + '-3827'} depth={depth + 1} onSelect={onSelect} />
        <Component3828 id={id + '-3828'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

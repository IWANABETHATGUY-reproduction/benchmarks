import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3817 } from '../c38/c3817';
import { Component3818 } from '../c38/c3818';
import { Component3819 } from '../c38/c3819';

interface Item1272<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1272 { Compact, Expanded, Hidden }

export interface Component1272Props extends BaseProps {
  label?: string;
  initialMode?: Mode1272;
  children?: ReactNode;
}

function computeItems1272(seed: number, size: number): Item1272[] {
  const items: Item1272[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 454) % 997 });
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

export function Component1272({ id, depth, className, onSelect, label = 'Component 1272', initialMode = Mode1272.Compact }: Component1272Props) {
  const [mode, setMode] = useState<Mode1272>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1272(454, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1272.Compact ? Mode1272.Expanded : Mode1272.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1272.Hidden) return null;

  return (
    <section className={classNames('component-1272', className, mode === Mode1272.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1272.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3817 id={id + '-3817'} depth={depth + 1} onSelect={onSelect} />
        <Component3818 id={id + '-3818'} depth={depth + 1} onSelect={onSelect} />
        <Component3819 id={id + '-3819'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

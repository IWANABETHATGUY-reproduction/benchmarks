import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4885 } from '../c48/c4885';
import { Component4886 } from '../c48/c4886';
import { Component4887 } from '../c48/c4887';

interface Item1628<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1628 { Compact, Expanded, Hidden }

export interface Component1628Props extends BaseProps {
  label?: string;
  initialMode?: Mode1628;
  children?: ReactNode;
}

function computeItems1628(seed: number, size: number): Item1628[] {
  const items: Item1628[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 617) % 997 });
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

export function Component1628({ id, depth, className, onSelect, label = 'Component 1628', initialMode = Mode1628.Compact }: Component1628Props) {
  const [mode, setMode] = useState<Mode1628>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1628(617, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1628.Compact ? Mode1628.Expanded : Mode1628.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1628.Hidden) return null;

  return (
    <section className={classNames('component-1628', className, mode === Mode1628.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1628.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4885 id={id + '-4885'} depth={depth + 1} onSelect={onSelect} />
        <Component4886 id={id + '-4886'} depth={depth + 1} onSelect={onSelect} />
        <Component4887 id={id + '-4887'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

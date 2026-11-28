import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4378 } from '../c43/c4378';
import { Component4379 } from '../c43/c4379';
import { Component4380 } from '../c43/c4380';

interface Item1459<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1459 { Compact, Expanded, Hidden }

export interface Component1459Props extends BaseProps {
  label?: string;
  initialMode?: Mode1459;
  children?: ReactNode;
}

function computeItems1459(seed: number, size: number): Item1459[] {
  const items: Item1459[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 507) % 997 });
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

export function Component1459({ id, depth, className, onSelect, label = 'Component 1459', initialMode = Mode1459.Compact }: Component1459Props) {
  const [mode, setMode] = useState<Mode1459>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1459(507, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1459.Compact ? Mode1459.Expanded : Mode1459.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1459.Hidden) return null;

  return (
    <section className={classNames('component-1459', className, mode === Mode1459.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1459.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4378 id={id + '-4378'} depth={depth + 1} onSelect={onSelect} />
        <Component4379 id={id + '-4379'} depth={depth + 1} onSelect={onSelect} />
        <Component4380 id={id + '-4380'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

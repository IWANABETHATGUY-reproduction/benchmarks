import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4597 } from '../c45/c4597';
import { Component4598 } from '../c45/c4598';
import { Component4599 } from '../c45/c4599';

interface Item1532<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1532 { Compact, Expanded, Hidden }

export interface Component1532Props extends BaseProps {
  label?: string;
  initialMode?: Mode1532;
  children?: ReactNode;
}

function computeItems1532(seed: number, size: number): Item1532[] {
  const items: Item1532[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 682) % 997 });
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

export function Component1532({ id, depth, className, onSelect, label = 'Component 1532', initialMode = Mode1532.Compact }: Component1532Props) {
  const [mode, setMode] = useState<Mode1532>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1532(682, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1532.Compact ? Mode1532.Expanded : Mode1532.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1532.Hidden) return null;

  return (
    <section className={classNames('component-1532', className, mode === Mode1532.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1532.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4597 id={id + '-4597'} depth={depth + 1} onSelect={onSelect} />
        <Component4598 id={id + '-4598'} depth={depth + 1} onSelect={onSelect} />
        <Component4599 id={id + '-4599'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

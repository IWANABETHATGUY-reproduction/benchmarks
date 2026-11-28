import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4423 } from '../c44/c4423';
import { Component4424 } from '../c44/c4424';
import { Component4425 } from '../c44/c4425';

interface Item1474<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1474 { Compact, Expanded, Hidden }

export interface Component1474Props extends BaseProps {
  label?: string;
  initialMode?: Mode1474;
  children?: ReactNode;
}

function computeItems1474(seed: number, size: number): Item1474[] {
  const items: Item1474[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 645) % 997 });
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

export function Component1474({ id, depth, className, onSelect, label = 'Component 1474', initialMode = Mode1474.Compact }: Component1474Props) {
  const [mode, setMode] = useState<Mode1474>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1474(645, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1474.Compact ? Mode1474.Expanded : Mode1474.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1474.Hidden) return null;

  return (
    <section className={classNames('component-1474', className, mode === Mode1474.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1474.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4423 id={id + '-4423'} depth={depth + 1} onSelect={onSelect} />
        <Component4424 id={id + '-4424'} depth={depth + 1} onSelect={onSelect} />
        <Component4425 id={id + '-4425'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

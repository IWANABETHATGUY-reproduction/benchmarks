import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component610 } from '../c6/c610';
import { Component611 } from '../c6/c611';
import { Component612 } from '../c6/c612';

interface Item203<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode203 { Compact, Expanded, Hidden }

export interface Component203Props extends BaseProps {
  label?: string;
  initialMode?: Mode203;
  children?: ReactNode;
}

function computeItems203(seed: number, size: number): Item203[] {
  const items: Item203[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 607) % 997 });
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

export function Component203({ id, depth, className, onSelect, label = 'Component 203', initialMode = Mode203.Compact }: Component203Props) {
  const [mode, setMode] = useState<Mode203>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems203(607, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode203.Compact ? Mode203.Expanded : Mode203.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode203.Hidden) return null;

  return (
    <section className={classNames('component-203', className, mode === Mode203.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode203.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component610 id={id + '-610'} depth={depth + 1} onSelect={onSelect} />
        <Component611 id={id + '-611'} depth={depth + 1} onSelect={onSelect} />
        <Component612 id={id + '-612'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

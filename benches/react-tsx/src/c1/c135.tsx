import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component406 } from '../c4/c406';
import { Component407 } from '../c4/c407';
import { Component408 } from '../c4/c408';

interface Item135<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode135 { Compact, Expanded, Hidden }

export interface Component135Props extends BaseProps {
  label?: string;
  initialMode?: Mode135;
  children?: ReactNode;
}

function computeItems135(seed: number, size: number): Item135[] {
  const items: Item135[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 383) % 997 });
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

export function Component135({ id, depth, className, onSelect, label = 'Component 135', initialMode = Mode135.Compact }: Component135Props) {
  const [mode, setMode] = useState<Mode135>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems135(383, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode135.Compact ? Mode135.Expanded : Mode135.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode135.Hidden) return null;

  return (
    <section className={classNames('component-135', className, mode === Mode135.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode135.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component406 id={id + '-406'} depth={depth + 1} onSelect={onSelect} />
        <Component407 id={id + '-407'} depth={depth + 1} onSelect={onSelect} />
        <Component408 id={id + '-408'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4747 } from '../c47/c4747';
import { Component4748 } from '../c47/c4748';
import { Component4749 } from '../c47/c4749';

interface Item1582<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1582 { Compact, Expanded, Hidden }

export interface Component1582Props extends BaseProps {
  label?: string;
  initialMode?: Mode1582;
  children?: ReactNode;
}

function computeItems1582(seed: number, size: number): Item1582[] {
  const items: Item1582[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 238) % 997 });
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

export function Component1582({ id, depth, className, onSelect, label = 'Component 1582', initialMode = Mode1582.Compact }: Component1582Props) {
  const [mode, setMode] = useState<Mode1582>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1582(238, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1582.Compact ? Mode1582.Expanded : Mode1582.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1582.Hidden) return null;

  return (
    <section className={classNames('component-1582', className, mode === Mode1582.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1582.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4747 id={id + '-4747'} depth={depth + 1} onSelect={onSelect} />
        <Component4748 id={id + '-4748'} depth={depth + 1} onSelect={onSelect} />
        <Component4749 id={id + '-4749'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

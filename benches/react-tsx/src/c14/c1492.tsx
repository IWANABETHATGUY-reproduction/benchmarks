import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4477 } from '../c44/c4477';
import { Component4478 } from '../c44/c4478';
import { Component4479 } from '../c44/c4479';

interface Item1492<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1492 { Compact, Expanded, Hidden }

export interface Component1492Props extends BaseProps {
  label?: string;
  initialMode?: Mode1492;
  children?: ReactNode;
}

function computeItems1492(seed: number, size: number): Item1492[] {
  const items: Item1492[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 501) % 997 });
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

export function Component1492({ id, depth, className, onSelect, label = 'Component 1492', initialMode = Mode1492.Compact }: Component1492Props) {
  const [mode, setMode] = useState<Mode1492>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1492(501, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1492.Compact ? Mode1492.Expanded : Mode1492.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1492.Hidden) return null;

  return (
    <section className={classNames('component-1492', className, mode === Mode1492.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1492.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4477 id={id + '-4477'} depth={depth + 1} onSelect={onSelect} />
        <Component4478 id={id + '-4478'} depth={depth + 1} onSelect={onSelect} />
        <Component4479 id={id + '-4479'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

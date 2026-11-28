import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4285 } from '../c42/c4285';
import { Component4286 } from '../c42/c4286';
import { Component4287 } from '../c42/c4287';

interface Item1428<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1428 { Compact, Expanded, Hidden }

export interface Component1428Props extends BaseProps {
  label?: string;
  initialMode?: Mode1428;
  children?: ReactNode;
}

function computeItems1428(seed: number, size: number): Item1428[] {
  const items: Item1428[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 596) % 997 });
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

export function Component1428({ id, depth, className, onSelect, label = 'Component 1428', initialMode = Mode1428.Compact }: Component1428Props) {
  const [mode, setMode] = useState<Mode1428>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1428(596, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1428.Compact ? Mode1428.Expanded : Mode1428.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1428.Hidden) return null;

  return (
    <section className={classNames('component-1428', className, mode === Mode1428.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1428.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4285 id={id + '-4285'} depth={depth + 1} onSelect={onSelect} />
        <Component4286 id={id + '-4286'} depth={depth + 1} onSelect={onSelect} />
        <Component4287 id={id + '-4287'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

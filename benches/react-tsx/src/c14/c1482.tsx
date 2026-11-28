import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4447 } from '../c44/c4447';
import { Component4448 } from '../c44/c4448';
import { Component4449 } from '../c44/c4449';

interface Item1482<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1482 { Compact, Expanded, Hidden }

export interface Component1482Props extends BaseProps {
  label?: string;
  initialMode?: Mode1482;
  children?: ReactNode;
}

function computeItems1482(seed: number, size: number): Item1482[] {
  const items: Item1482[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 293) % 997 });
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

export function Component1482({ id, depth, className, onSelect, label = 'Component 1482', initialMode = Mode1482.Compact }: Component1482Props) {
  const [mode, setMode] = useState<Mode1482>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1482(293, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1482.Compact ? Mode1482.Expanded : Mode1482.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1482.Hidden) return null;

  return (
    <section className={classNames('component-1482', className, mode === Mode1482.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1482.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4447 id={id + '-4447'} depth={depth + 1} onSelect={onSelect} />
        <Component4448 id={id + '-4448'} depth={depth + 1} onSelect={onSelect} />
        <Component4449 id={id + '-4449'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

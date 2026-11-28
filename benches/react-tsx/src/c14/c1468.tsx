import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4405 } from '../c44/c4405';
import { Component4406 } from '../c44/c4406';
import { Component4407 } from '../c44/c4407';

interface Item1468<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1468 { Compact, Expanded, Hidden }

export interface Component1468Props extends BaseProps {
  label?: string;
  initialMode?: Mode1468;
  children?: ReactNode;
}

function computeItems1468(seed: number, size: number): Item1468[] {
  const items: Item1468[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 379) % 997 });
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

export function Component1468({ id, depth, className, onSelect, label = 'Component 1468', initialMode = Mode1468.Compact }: Component1468Props) {
  const [mode, setMode] = useState<Mode1468>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1468(379, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1468.Compact ? Mode1468.Expanded : Mode1468.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1468.Hidden) return null;

  return (
    <section className={classNames('component-1468', className, mode === Mode1468.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1468.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4405 id={id + '-4405'} depth={depth + 1} onSelect={onSelect} />
        <Component4406 id={id + '-4406'} depth={depth + 1} onSelect={onSelect} />
        <Component4407 id={id + '-4407'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4324 } from '../c43/c4324';
import { Component4325 } from '../c43/c4325';
import { Component4326 } from '../c43/c4326';

interface Item1441<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1441 { Compact, Expanded, Hidden }

export interface Component1441Props extends BaseProps {
  label?: string;
  initialMode?: Mode1441;
  children?: ReactNode;
}

function computeItems1441(seed: number, size: number): Item1441[] {
  const items: Item1441[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 176) % 997 });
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

export function Component1441({ id, depth, className, onSelect, label = 'Component 1441', initialMode = Mode1441.Compact }: Component1441Props) {
  const [mode, setMode] = useState<Mode1441>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1441(176, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1441.Compact ? Mode1441.Expanded : Mode1441.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1441.Hidden) return null;

  return (
    <section className={classNames('component-1441', className, mode === Mode1441.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1441.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4324 id={id + '-4324'} depth={depth + 1} onSelect={onSelect} />
        <Component4325 id={id + '-4325'} depth={depth + 1} onSelect={onSelect} />
        <Component4326 id={id + '-4326'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3466 } from '../c34/c3466';
import { Component3467 } from '../c34/c3467';
import { Component3468 } from '../c34/c3468';

interface Item1155<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1155 { Compact, Expanded, Hidden }

export interface Component1155Props extends BaseProps {
  label?: string;
  initialMode?: Mode1155;
  children?: ReactNode;
}

function computeItems1155(seed: number, size: number): Item1155[] {
  const items: Item1155[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 746) % 997 });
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

export function Component1155({ id, depth, className, onSelect, label = 'Component 1155', initialMode = Mode1155.Compact }: Component1155Props) {
  const [mode, setMode] = useState<Mode1155>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1155(746, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1155.Compact ? Mode1155.Expanded : Mode1155.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1155.Hidden) return null;

  return (
    <section className={classNames('component-1155', className, mode === Mode1155.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1155.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3466 id={id + '-3466'} depth={depth + 1} onSelect={onSelect} />
        <Component3467 id={id + '-3467'} depth={depth + 1} onSelect={onSelect} />
        <Component3468 id={id + '-3468'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

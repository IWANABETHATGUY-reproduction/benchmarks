import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4987 } from '../c49/c4987';
import { Component4988 } from '../c49/c4988';
import { Component4989 } from '../c49/c4989';

interface Item1662<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1662 { Compact, Expanded, Hidden }

export interface Component1662Props extends BaseProps {
  label?: string;
  initialMode?: Mode1662;
  children?: ReactNode;
}

function computeItems1662(seed: number, size: number): Item1662[] {
  const items: Item1662[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 632) % 997 });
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

export function Component1662({ id, depth, className, onSelect, label = 'Component 1662', initialMode = Mode1662.Compact }: Component1662Props) {
  const [mode, setMode] = useState<Mode1662>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1662(632, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1662.Compact ? Mode1662.Expanded : Mode1662.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1662.Hidden) return null;

  return (
    <section className={classNames('component-1662', className, mode === Mode1662.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1662.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4987 id={id + '-4987'} depth={depth + 1} onSelect={onSelect} />
        <Component4988 id={id + '-4988'} depth={depth + 1} onSelect={onSelect} />
        <Component4989 id={id + '-4989'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4648 } from '../c46/c4648';
import { Component4649 } from '../c46/c4649';
import { Component4650 } from '../c46/c4650';

interface Item1549<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1549 { Compact, Expanded, Hidden }

export interface Component1549Props extends BaseProps {
  label?: string;
  initialMode?: Mode1549;
  children?: ReactNode;
}

function computeItems1549(seed: number, size: number): Item1549[] {
  const items: Item1549[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 952) % 997 });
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

export function Component1549({ id, depth, className, onSelect, label = 'Component 1549', initialMode = Mode1549.Compact }: Component1549Props) {
  const [mode, setMode] = useState<Mode1549>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1549(952, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1549.Compact ? Mode1549.Expanded : Mode1549.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1549.Hidden) return null;

  return (
    <section className={classNames('component-1549', className, mode === Mode1549.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1549.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4648 id={id + '-4648'} depth={depth + 1} onSelect={onSelect} />
        <Component4649 id={id + '-4649'} depth={depth + 1} onSelect={onSelect} />
        <Component4650 id={id + '-4650'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

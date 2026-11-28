import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3694 } from '../c36/c3694';
import { Component3695 } from '../c36/c3695';
import { Component3696 } from '../c36/c3696';

interface Item1231<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1231 { Compact, Expanded, Hidden }

export interface Component1231Props extends BaseProps {
  label?: string;
  initialMode?: Mode1231;
  children?: ReactNode;
}

function computeItems1231(seed: number, size: number): Item1231[] {
  const items: Item1231[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 579) % 997 });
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

export function Component1231({ id, depth, className, onSelect, label = 'Component 1231', initialMode = Mode1231.Compact }: Component1231Props) {
  const [mode, setMode] = useState<Mode1231>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1231(579, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1231.Compact ? Mode1231.Expanded : Mode1231.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1231.Hidden) return null;

  return (
    <section className={classNames('component-1231', className, mode === Mode1231.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1231.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3694 id={id + '-3694'} depth={depth + 1} onSelect={onSelect} />
        <Component3695 id={id + '-3695'} depth={depth + 1} onSelect={onSelect} />
        <Component3696 id={id + '-3696'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

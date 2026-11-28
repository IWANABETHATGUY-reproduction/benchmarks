import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3157 } from '../c31/c3157';
import { Component3158 } from '../c31/c3158';
import { Component3159 } from '../c31/c3159';

interface Item1052<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1052 { Compact, Expanded, Hidden }

export interface Component1052Props extends BaseProps {
  label?: string;
  initialMode?: Mode1052;
  children?: ReactNode;
}

function computeItems1052(seed: number, size: number): Item1052[] {
  const items: Item1052[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 16) % 997 });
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

export function Component1052({ id, depth, className, onSelect, label = 'Component 1052', initialMode = Mode1052.Compact }: Component1052Props) {
  const [mode, setMode] = useState<Mode1052>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1052(16, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1052.Compact ? Mode1052.Expanded : Mode1052.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1052.Hidden) return null;

  return (
    <section className={classNames('component-1052', className, mode === Mode1052.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1052.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3157 id={id + '-3157'} depth={depth + 1} onSelect={onSelect} />
        <Component3158 id={id + '-3158'} depth={depth + 1} onSelect={onSelect} />
        <Component3159 id={id + '-3159'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

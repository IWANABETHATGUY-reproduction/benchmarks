import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3328 } from '../c33/c3328';
import { Component3329 } from '../c33/c3329';
import { Component3330 } from '../c33/c3330';

interface Item1109<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1109 { Compact, Expanded, Hidden }

export interface Component1109Props extends BaseProps {
  label?: string;
  initialMode?: Mode1109;
  children?: ReactNode;
}

function computeItems1109(seed: number, size: number): Item1109[] {
  const items: Item1109[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 422) % 997 });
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

export function Component1109({ id, depth, className, onSelect, label = 'Component 1109', initialMode = Mode1109.Compact }: Component1109Props) {
  const [mode, setMode] = useState<Mode1109>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1109(422, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1109.Compact ? Mode1109.Expanded : Mode1109.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1109.Hidden) return null;

  return (
    <section className={classNames('component-1109', className, mode === Mode1109.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1109.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3328 id={id + '-3328'} depth={depth + 1} onSelect={onSelect} />
        <Component3329 id={id + '-3329'} depth={depth + 1} onSelect={onSelect} />
        <Component3330 id={id + '-3330'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

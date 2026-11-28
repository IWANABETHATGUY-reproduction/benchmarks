import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3232 } from '../c32/c3232';
import { Component3233 } from '../c32/c3233';
import { Component3234 } from '../c32/c3234';

interface Item1077<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1077 { Compact, Expanded, Hidden }

export interface Component1077Props extends BaseProps {
  label?: string;
  initialMode?: Mode1077;
  children?: ReactNode;
}

function computeItems1077(seed: number, size: number): Item1077[] {
  const items: Item1077[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 943) % 997 });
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

export function Component1077({ id, depth, className, onSelect, label = 'Component 1077', initialMode = Mode1077.Compact }: Component1077Props) {
  const [mode, setMode] = useState<Mode1077>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1077(943, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1077.Compact ? Mode1077.Expanded : Mode1077.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1077.Hidden) return null;

  return (
    <section className={classNames('component-1077', className, mode === Mode1077.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1077.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3232 id={id + '-3232'} depth={depth + 1} onSelect={onSelect} />
        <Component3233 id={id + '-3233'} depth={depth + 1} onSelect={onSelect} />
        <Component3234 id={id + '-3234'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

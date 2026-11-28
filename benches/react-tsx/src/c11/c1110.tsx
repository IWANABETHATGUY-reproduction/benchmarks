import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3331 } from '../c33/c3331';
import { Component3332 } from '../c33/c3332';
import { Component3333 } from '../c33/c3333';

interface Item1110<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1110 { Compact, Expanded, Hidden }

export interface Component1110Props extends BaseProps {
  label?: string;
  initialMode?: Mode1110;
  children?: ReactNode;
}

function computeItems1110(seed: number, size: number): Item1110[] {
  const items: Item1110[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 758) % 997 });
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

export function Component1110({ id, depth, className, onSelect, label = 'Component 1110', initialMode = Mode1110.Compact }: Component1110Props) {
  const [mode, setMode] = useState<Mode1110>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1110(758, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1110.Compact ? Mode1110.Expanded : Mode1110.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1110.Hidden) return null;

  return (
    <section className={classNames('component-1110', className, mode === Mode1110.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1110.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3331 id={id + '-3331'} depth={depth + 1} onSelect={onSelect} />
        <Component3332 id={id + '-3332'} depth={depth + 1} onSelect={onSelect} />
        <Component3333 id={id + '-3333'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

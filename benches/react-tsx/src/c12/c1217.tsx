import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3652 } from '../c36/c3652';
import { Component3653 } from '../c36/c3653';
import { Component3654 } from '../c36/c3654';

interface Item1217<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1217 { Compact, Expanded, Hidden }

export interface Component1217Props extends BaseProps {
  label?: string;
  initialMode?: Mode1217;
  children?: ReactNode;
}

function computeItems1217(seed: number, size: number): Item1217[] {
  const items: Item1217[] = [];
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

export function Component1217({ id, depth, className, onSelect, label = 'Component 1217', initialMode = Mode1217.Compact }: Component1217Props) {
  const [mode, setMode] = useState<Mode1217>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1217(16, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1217.Compact ? Mode1217.Expanded : Mode1217.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1217.Hidden) return null;

  return (
    <section className={classNames('component-1217', className, mode === Mode1217.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1217.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3652 id={id + '-3652'} depth={depth + 1} onSelect={onSelect} />
        <Component3653 id={id + '-3653'} depth={depth + 1} onSelect={onSelect} />
        <Component3654 id={id + '-3654'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

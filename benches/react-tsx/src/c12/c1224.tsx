import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3673 } from '../c36/c3673';
import { Component3674 } from '../c36/c3674';
import { Component3675 } from '../c36/c3675';

interface Item1224<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1224 { Compact, Expanded, Hidden }

export interface Component1224Props extends BaseProps {
  label?: string;
  initialMode?: Mode1224;
  children?: ReactNode;
}

function computeItems1224(seed: number, size: number): Item1224[] {
  const items: Item1224[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 446) % 997 });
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

export function Component1224({ id, depth, className, onSelect, label = 'Component 1224', initialMode = Mode1224.Compact }: Component1224Props) {
  const [mode, setMode] = useState<Mode1224>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1224(446, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1224.Compact ? Mode1224.Expanded : Mode1224.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1224.Hidden) return null;

  return (
    <section className={classNames('component-1224', className, mode === Mode1224.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1224.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3673 id={id + '-3673'} depth={depth + 1} onSelect={onSelect} />
        <Component3674 id={id + '-3674'} depth={depth + 1} onSelect={onSelect} />
        <Component3675 id={id + '-3675'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

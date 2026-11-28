import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4633 } from '../c46/c4633';
import { Component4634 } from '../c46/c4634';
import { Component4635 } from '../c46/c4635';

interface Item1544<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1544 { Compact, Expanded, Hidden }

export interface Component1544Props extends BaseProps {
  label?: string;
  initialMode?: Mode1544;
  children?: ReactNode;
}

function computeItems1544(seed: number, size: number): Item1544[] {
  const items: Item1544[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 685) % 997 });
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

export function Component1544({ id, depth, className, onSelect, label = 'Component 1544', initialMode = Mode1544.Compact }: Component1544Props) {
  const [mode, setMode] = useState<Mode1544>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1544(685, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1544.Compact ? Mode1544.Expanded : Mode1544.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1544.Hidden) return null;

  return (
    <section className={classNames('component-1544', className, mode === Mode1544.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1544.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4633 id={id + '-4633'} depth={depth + 1} onSelect={onSelect} />
        <Component4634 id={id + '-4634'} depth={depth + 1} onSelect={onSelect} />
        <Component4635 id={id + '-4635'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

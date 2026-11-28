import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4711 } from '../c47/c4711';
import { Component4712 } from '../c47/c4712';
import { Component4713 } from '../c47/c4713';

interface Item1570<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1570 { Compact, Expanded, Hidden }

export interface Component1570Props extends BaseProps {
  label?: string;
  initialMode?: Mode1570;
  children?: ReactNode;
}

function computeItems1570(seed: number, size: number): Item1570[] {
  const items: Item1570[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 170) % 997 });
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

export function Component1570({ id, depth, className, onSelect, label = 'Component 1570', initialMode = Mode1570.Compact }: Component1570Props) {
  const [mode, setMode] = useState<Mode1570>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1570(170, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1570.Compact ? Mode1570.Expanded : Mode1570.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1570.Hidden) return null;

  return (
    <section className={classNames('component-1570', className, mode === Mode1570.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1570.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4711 id={id + '-4711'} depth={depth + 1} onSelect={onSelect} />
        <Component4712 id={id + '-4712'} depth={depth + 1} onSelect={onSelect} />
        <Component4713 id={id + '-4713'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

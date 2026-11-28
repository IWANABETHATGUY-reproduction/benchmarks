import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4408 } from '../c44/c4408';
import { Component4409 } from '../c44/c4409';
import { Component4410 } from '../c44/c4410';

interface Item1469<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1469 { Compact, Expanded, Hidden }

export interface Component1469Props extends BaseProps {
  label?: string;
  initialMode?: Mode1469;
  children?: ReactNode;
}

function computeItems1469(seed: number, size: number): Item1469[] {
  const items: Item1469[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 959) % 997 });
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

export function Component1469({ id, depth, className, onSelect, label = 'Component 1469', initialMode = Mode1469.Compact }: Component1469Props) {
  const [mode, setMode] = useState<Mode1469>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1469(959, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1469.Compact ? Mode1469.Expanded : Mode1469.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1469.Hidden) return null;

  return (
    <section className={classNames('component-1469', className, mode === Mode1469.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1469.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4408 id={id + '-4408'} depth={depth + 1} onSelect={onSelect} />
        <Component4409 id={id + '-4409'} depth={depth + 1} onSelect={onSelect} />
        <Component4410 id={id + '-4410'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

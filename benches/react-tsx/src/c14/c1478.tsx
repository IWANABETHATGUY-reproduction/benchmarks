import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4435 } from '../c44/c4435';
import { Component4436 } from '../c44/c4436';
import { Component4437 } from '../c44/c4437';

interface Item1478<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1478 { Compact, Expanded, Hidden }

export interface Component1478Props extends BaseProps {
  label?: string;
  initialMode?: Mode1478;
  children?: ReactNode;
}

function computeItems1478(seed: number, size: number): Item1478[] {
  const items: Item1478[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 560) % 997 });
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

export function Component1478({ id, depth, className, onSelect, label = 'Component 1478', initialMode = Mode1478.Compact }: Component1478Props) {
  const [mode, setMode] = useState<Mode1478>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1478(560, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1478.Compact ? Mode1478.Expanded : Mode1478.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1478.Hidden) return null;

  return (
    <section className={classNames('component-1478', className, mode === Mode1478.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1478.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4435 id={id + '-4435'} depth={depth + 1} onSelect={onSelect} />
        <Component4436 id={id + '-4436'} depth={depth + 1} onSelect={onSelect} />
        <Component4437 id={id + '-4437'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

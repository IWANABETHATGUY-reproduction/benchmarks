import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3730 } from '../c37/c3730';
import { Component3731 } from '../c37/c3731';
import { Component3732 } from '../c37/c3732';

interface Item1243<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1243 { Compact, Expanded, Hidden }

export interface Component1243Props extends BaseProps {
  label?: string;
  initialMode?: Mode1243;
  children?: ReactNode;
}

function computeItems1243(seed: number, size: number): Item1243[] {
  const items: Item1243[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 891) % 997 });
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

export function Component1243({ id, depth, className, onSelect, label = 'Component 1243', initialMode = Mode1243.Compact }: Component1243Props) {
  const [mode, setMode] = useState<Mode1243>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1243(891, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1243.Compact ? Mode1243.Expanded : Mode1243.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1243.Hidden) return null;

  return (
    <section className={classNames('component-1243', className, mode === Mode1243.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1243.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3730 id={id + '-3730'} depth={depth + 1} onSelect={onSelect} />
        <Component3731 id={id + '-3731'} depth={depth + 1} onSelect={onSelect} />
        <Component3732 id={id + '-3732'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

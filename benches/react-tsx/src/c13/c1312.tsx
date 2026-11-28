import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3937 } from '../c39/c3937';
import { Component3938 } from '../c39/c3938';
import { Component3939 } from '../c39/c3939';

interface Item1312<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1312 { Compact, Expanded, Hidden }

export interface Component1312Props extends BaseProps {
  label?: string;
  initialMode?: Mode1312;
  children?: ReactNode;
}

function computeItems1312(seed: number, size: number): Item1312[] {
  const items: Item1312[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 963) % 997 });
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

export function Component1312({ id, depth, className, onSelect, label = 'Component 1312', initialMode = Mode1312.Compact }: Component1312Props) {
  const [mode, setMode] = useState<Mode1312>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1312(963, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1312.Compact ? Mode1312.Expanded : Mode1312.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1312.Hidden) return null;

  return (
    <section className={classNames('component-1312', className, mode === Mode1312.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1312.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3937 id={id + '-3937'} depth={depth + 1} onSelect={onSelect} />
        <Component3938 id={id + '-3938'} depth={depth + 1} onSelect={onSelect} />
        <Component3939 id={id + '-3939'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

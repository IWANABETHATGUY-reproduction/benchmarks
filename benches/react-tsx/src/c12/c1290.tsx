import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3871 } from '../c38/c3871';
import { Component3872 } from '../c38/c3872';
import { Component3873 } from '../c38/c3873';

interface Item1290<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1290 { Compact, Expanded, Hidden }

export interface Component1290Props extends BaseProps {
  label?: string;
  initialMode?: Mode1290;
  children?: ReactNode;
}

function computeItems1290(seed: number, size: number): Item1290[] {
  const items: Item1290[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 931) % 997 });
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

export function Component1290({ id, depth, className, onSelect, label = 'Component 1290', initialMode = Mode1290.Compact }: Component1290Props) {
  const [mode, setMode] = useState<Mode1290>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1290(931, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1290.Compact ? Mode1290.Expanded : Mode1290.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1290.Hidden) return null;

  return (
    <section className={classNames('component-1290', className, mode === Mode1290.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1290.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3871 id={id + '-3871'} depth={depth + 1} onSelect={onSelect} />
        <Component3872 id={id + '-3872'} depth={depth + 1} onSelect={onSelect} />
        <Component3873 id={id + '-3873'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

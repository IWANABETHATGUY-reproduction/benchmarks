import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4390 } from '../c43/c4390';
import { Component4391 } from '../c43/c4391';
import { Component4392 } from '../c43/c4392';

interface Item1463<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1463 { Compact, Expanded, Hidden }

export interface Component1463Props extends BaseProps {
  label?: string;
  initialMode?: Mode1463;
  children?: ReactNode;
}

function computeItems1463(seed: number, size: number): Item1463[] {
  const items: Item1463[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 62) % 997 });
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

export function Component1463({ id, depth, className, onSelect, label = 'Component 1463', initialMode = Mode1463.Compact }: Component1463Props) {
  const [mode, setMode] = useState<Mode1463>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1463(62, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1463.Compact ? Mode1463.Expanded : Mode1463.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1463.Hidden) return null;

  return (
    <section className={classNames('component-1463', className, mode === Mode1463.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1463.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4390 id={id + '-4390'} depth={depth + 1} onSelect={onSelect} />
        <Component4391 id={id + '-4391'} depth={depth + 1} onSelect={onSelect} />
        <Component4392 id={id + '-4392'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

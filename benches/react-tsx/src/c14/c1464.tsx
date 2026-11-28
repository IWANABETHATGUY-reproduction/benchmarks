import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4393 } from '../c43/c4393';
import { Component4394 } from '../c43/c4394';
import { Component4395 } from '../c43/c4395';

interface Item1464<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1464 { Compact, Expanded, Hidden }

export interface Component1464Props extends BaseProps {
  label?: string;
  initialMode?: Mode1464;
  children?: ReactNode;
}

function computeItems1464(seed: number, size: number): Item1464[] {
  const items: Item1464[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 438) % 997 });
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

export function Component1464({ id, depth, className, onSelect, label = 'Component 1464', initialMode = Mode1464.Compact }: Component1464Props) {
  const [mode, setMode] = useState<Mode1464>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1464(438, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1464.Compact ? Mode1464.Expanded : Mode1464.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1464.Hidden) return null;

  return (
    <section className={classNames('component-1464', className, mode === Mode1464.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1464.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4393 id={id + '-4393'} depth={depth + 1} onSelect={onSelect} />
        <Component4394 id={id + '-4394'} depth={depth + 1} onSelect={onSelect} />
        <Component4395 id={id + '-4395'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

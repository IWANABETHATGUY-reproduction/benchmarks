import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4564 } from '../c45/c4564';
import { Component4565 } from '../c45/c4565';
import { Component4566 } from '../c45/c4566';

interface Item1521<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1521 { Compact, Expanded, Hidden }

export interface Component1521Props extends BaseProps {
  label?: string;
  initialMode?: Mode1521;
  children?: ReactNode;
}

function computeItems1521(seed: number, size: number): Item1521[] {
  const items: Item1521[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 645) % 997 });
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

export function Component1521({ id, depth, className, onSelect, label = 'Component 1521', initialMode = Mode1521.Compact }: Component1521Props) {
  const [mode, setMode] = useState<Mode1521>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1521(645, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1521.Compact ? Mode1521.Expanded : Mode1521.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1521.Hidden) return null;

  return (
    <section className={classNames('component-1521', className, mode === Mode1521.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1521.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4564 id={id + '-4564'} depth={depth + 1} onSelect={onSelect} />
        <Component4565 id={id + '-4565'} depth={depth + 1} onSelect={onSelect} />
        <Component4566 id={id + '-4566'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

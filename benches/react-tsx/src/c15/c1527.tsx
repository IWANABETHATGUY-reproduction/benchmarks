import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4582 } from '../c45/c4582';
import { Component4583 } from '../c45/c4583';
import { Component4584 } from '../c45/c4584';

interface Item1527<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1527 { Compact, Expanded, Hidden }

export interface Component1527Props extends BaseProps {
  label?: string;
  initialMode?: Mode1527;
  children?: ReactNode;
}

function computeItems1527(seed: number, size: number): Item1527[] {
  const items: Item1527[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 820) % 997 });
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

export function Component1527({ id, depth, className, onSelect, label = 'Component 1527', initialMode = Mode1527.Compact }: Component1527Props) {
  const [mode, setMode] = useState<Mode1527>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1527(820, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1527.Compact ? Mode1527.Expanded : Mode1527.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1527.Hidden) return null;

  return (
    <section className={classNames('component-1527', className, mode === Mode1527.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1527.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4582 id={id + '-4582'} depth={depth + 1} onSelect={onSelect} />
        <Component4583 id={id + '-4583'} depth={depth + 1} onSelect={onSelect} />
        <Component4584 id={id + '-4584'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

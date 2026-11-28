import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4930 } from '../c49/c4930';
import { Component4931 } from '../c49/c4931';
import { Component4932 } from '../c49/c4932';

interface Item1643<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1643 { Compact, Expanded, Hidden }

export interface Component1643Props extends BaseProps {
  label?: string;
  initialMode?: Mode1643;
  children?: ReactNode;
}

function computeItems1643(seed: number, size: number): Item1643[] {
  const items: Item1643[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 424) % 997 });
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

export function Component1643({ id, depth, className, onSelect, label = 'Component 1643', initialMode = Mode1643.Compact }: Component1643Props) {
  const [mode, setMode] = useState<Mode1643>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1643(424, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1643.Compact ? Mode1643.Expanded : Mode1643.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1643.Hidden) return null;

  return (
    <section className={classNames('component-1643', className, mode === Mode1643.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1643.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4930 id={id + '-4930'} depth={depth + 1} onSelect={onSelect} />
        <Component4931 id={id + '-4931'} depth={depth + 1} onSelect={onSelect} />
        <Component4932 id={id + '-4932'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

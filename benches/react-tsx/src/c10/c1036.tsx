import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3109 } from '../c31/c3109';
import { Component3110 } from '../c31/c3110';
import { Component3111 } from '../c31/c3111';

interface Item1036<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1036 { Compact, Expanded, Hidden }

export interface Component1036Props extends BaseProps {
  label?: string;
  initialMode?: Mode1036;
  children?: ReactNode;
}

function computeItems1036(seed: number, size: number): Item1036[] {
  const items: Item1036[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 620) % 997 });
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

export function Component1036({ id, depth, className, onSelect, label = 'Component 1036', initialMode = Mode1036.Compact }: Component1036Props) {
  const [mode, setMode] = useState<Mode1036>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1036(620, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1036.Compact ? Mode1036.Expanded : Mode1036.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1036.Hidden) return null;

  return (
    <section className={classNames('component-1036', className, mode === Mode1036.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1036.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3109 id={id + '-3109'} depth={depth + 1} onSelect={onSelect} />
        <Component3110 id={id + '-3110'} depth={depth + 1} onSelect={onSelect} />
        <Component3111 id={id + '-3111'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4078 } from '../c40/c4078';
import { Component4079 } from '../c40/c4079';
import { Component4080 } from '../c40/c4080';

interface Item1359<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1359 { Compact, Expanded, Hidden }

export interface Component1359Props extends BaseProps {
  label?: string;
  initialMode?: Mode1359;
  children?: ReactNode;
}

function computeItems1359(seed: number, size: number): Item1359[] {
  const items: Item1359[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 413) % 997 });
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

export function Component1359({ id, depth, className, onSelect, label = 'Component 1359', initialMode = Mode1359.Compact }: Component1359Props) {
  const [mode, setMode] = useState<Mode1359>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1359(413, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1359.Compact ? Mode1359.Expanded : Mode1359.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1359.Hidden) return null;

  return (
    <section className={classNames('component-1359', className, mode === Mode1359.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1359.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4078 id={id + '-4078'} depth={depth + 1} onSelect={onSelect} />
        <Component4079 id={id + '-4079'} depth={depth + 1} onSelect={onSelect} />
        <Component4080 id={id + '-4080'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

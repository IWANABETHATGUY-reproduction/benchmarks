import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1078 } from '../c10/c1078';
import { Component1079 } from '../c10/c1079';
import { Component1080 } from '../c10/c1080';

interface Item359<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode359 { Compact, Expanded, Hidden }

export interface Component359Props extends BaseProps {
  label?: string;
  initialMode?: Mode359;
  children?: ReactNode;
}

function computeItems359(seed: number, size: number): Item359[] {
  const items: Item359[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 187) % 997 });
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

export function Component359({ id, depth, className, onSelect, label = 'Component 359', initialMode = Mode359.Compact }: Component359Props) {
  const [mode, setMode] = useState<Mode359>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems359(187, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode359.Compact ? Mode359.Expanded : Mode359.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode359.Hidden) return null;

  return (
    <section className={classNames('component-359', className, mode === Mode359.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode359.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1078 id={id + '-1078'} depth={depth + 1} onSelect={onSelect} />
        <Component1079 id={id + '-1079'} depth={depth + 1} onSelect={onSelect} />
        <Component1080 id={id + '-1080'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

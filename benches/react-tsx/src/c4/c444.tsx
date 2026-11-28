import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1333 } from '../c13/c1333';
import { Component1334 } from '../c13/c1334';
import { Component1335 } from '../c13/c1335';

interface Item444<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode444 { Compact, Expanded, Hidden }

export interface Component444Props extends BaseProps {
  label?: string;
  initialMode?: Mode444;
  children?: ReactNode;
}

function computeItems444(seed: number, size: number): Item444[] {
  const items: Item444[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 849) % 997 });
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

export function Component444({ id, depth, className, onSelect, label = 'Component 444', initialMode = Mode444.Compact }: Component444Props) {
  const [mode, setMode] = useState<Mode444>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems444(849, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode444.Compact ? Mode444.Expanded : Mode444.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode444.Hidden) return null;

  return (
    <section className={classNames('component-444', className, mode === Mode444.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode444.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1333 id={id + '-1333'} depth={depth + 1} onSelect={onSelect} />
        <Component1334 id={id + '-1334'} depth={depth + 1} onSelect={onSelect} />
        <Component1335 id={id + '-1335'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

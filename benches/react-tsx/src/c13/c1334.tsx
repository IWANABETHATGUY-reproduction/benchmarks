import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4003 } from '../c40/c4003';
import { Component4004 } from '../c40/c4004';
import { Component4005 } from '../c40/c4005';

interface Item1334<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1334 { Compact, Expanded, Hidden }

export interface Component1334Props extends BaseProps {
  label?: string;
  initialMode?: Mode1334;
  children?: ReactNode;
}

function computeItems1334(seed: number, size: number): Item1334[] {
  const items: Item1334[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 458) % 997 });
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

export function Component1334({ id, depth, className, onSelect, label = 'Component 1334', initialMode = Mode1334.Compact }: Component1334Props) {
  const [mode, setMode] = useState<Mode1334>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1334(458, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1334.Compact ? Mode1334.Expanded : Mode1334.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1334.Hidden) return null;

  return (
    <section className={classNames('component-1334', className, mode === Mode1334.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1334.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4003 id={id + '-4003'} depth={depth + 1} onSelect={onSelect} />
        <Component4004 id={id + '-4004'} depth={depth + 1} onSelect={onSelect} />
        <Component4005 id={id + '-4005'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

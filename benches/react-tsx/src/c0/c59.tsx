import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component178 } from '../c1/c178';
import { Component179 } from '../c1/c179';
import { Component180 } from '../c1/c180';

interface Item59<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode59 { Compact, Expanded, Hidden }

export interface Component59Props extends BaseProps {
  label?: string;
  initialMode?: Mode59;
  children?: ReactNode;
}

function computeItems59(seed: number, size: number): Item59[] {
  const items: Item59[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 918) % 997 });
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

export function Component59({ id, depth, className, onSelect, label = 'Component 59', initialMode = Mode59.Compact }: Component59Props) {
  const [mode, setMode] = useState<Mode59>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems59(918, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode59.Compact ? Mode59.Expanded : Mode59.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode59.Hidden) return null;

  return (
    <section className={classNames('component-59', className, mode === Mode59.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode59.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component178 id={id + '-178'} depth={depth + 1} onSelect={onSelect} />
        <Component179 id={id + '-179'} depth={depth + 1} onSelect={onSelect} />
        <Component180 id={id + '-180'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4141 } from '../c41/c4141';
import { Component4142 } from '../c41/c4142';
import { Component4143 } from '../c41/c4143';

interface Item1380<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1380 { Compact, Expanded, Hidden }

export interface Component1380Props extends BaseProps {
  label?: string;
  initialMode?: Mode1380;
  children?: ReactNode;
}

function computeItems1380(seed: number, size: number): Item1380[] {
  const items: Item1380[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 63) % 997 });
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

export function Component1380({ id, depth, className, onSelect, label = 'Component 1380', initialMode = Mode1380.Compact }: Component1380Props) {
  const [mode, setMode] = useState<Mode1380>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1380(63, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1380.Compact ? Mode1380.Expanded : Mode1380.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1380.Hidden) return null;

  return (
    <section className={classNames('component-1380', className, mode === Mode1380.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1380.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4141 id={id + '-4141'} depth={depth + 1} onSelect={onSelect} />
        <Component4142 id={id + '-4142'} depth={depth + 1} onSelect={onSelect} />
        <Component4143 id={id + '-4143'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1600 } from '../c16/c1600';
import { Component1601 } from '../c16/c1601';
import { Component1602 } from '../c16/c1602';

interface Item533<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode533 { Compact, Expanded, Hidden }

export interface Component533Props extends BaseProps {
  label?: string;
  initialMode?: Mode533;
  children?: ReactNode;
}

function computeItems533(seed: number, size: number): Item533[] {
  const items: Item533[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 649) % 997 });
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

export function Component533({ id, depth, className, onSelect, label = 'Component 533', initialMode = Mode533.Compact }: Component533Props) {
  const [mode, setMode] = useState<Mode533>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems533(649, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode533.Compact ? Mode533.Expanded : Mode533.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode533.Hidden) return null;

  return (
    <section className={classNames('component-533', className, mode === Mode533.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode533.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1600 id={id + '-1600'} depth={depth + 1} onSelect={onSelect} />
        <Component1601 id={id + '-1601'} depth={depth + 1} onSelect={onSelect} />
        <Component1602 id={id + '-1602'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

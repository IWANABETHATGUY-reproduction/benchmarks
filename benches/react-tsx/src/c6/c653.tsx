import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1960 } from '../c19/c1960';
import { Component1961 } from '../c19/c1961';
import { Component1962 } from '../c19/c1962';

interface Item653<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode653 { Compact, Expanded, Hidden }

export interface Component653Props extends BaseProps {
  label?: string;
  initialMode?: Mode653;
  children?: ReactNode;
}

function computeItems653(seed: number, size: number): Item653[] {
  const items: Item653[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 225) % 997 });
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

export function Component653({ id, depth, className, onSelect, label = 'Component 653', initialMode = Mode653.Compact }: Component653Props) {
  const [mode, setMode] = useState<Mode653>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems653(225, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode653.Compact ? Mode653.Expanded : Mode653.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode653.Hidden) return null;

  return (
    <section className={classNames('component-653', className, mode === Mode653.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode653.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1960 id={id + '-1960'} depth={depth + 1} onSelect={onSelect} />
        <Component1961 id={id + '-1961'} depth={depth + 1} onSelect={onSelect} />
        <Component1962 id={id + '-1962'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

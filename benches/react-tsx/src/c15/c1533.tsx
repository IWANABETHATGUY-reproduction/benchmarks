import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4600 } from '../c46/c4600';
import { Component4601 } from '../c46/c4601';
import { Component4602 } from '../c46/c4602';

interface Item1533<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1533 { Compact, Expanded, Hidden }

export interface Component1533Props extends BaseProps {
  label?: string;
  initialMode?: Mode1533;
  children?: ReactNode;
}

function computeItems1533(seed: number, size: number): Item1533[] {
  const items: Item1533[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 870) % 997 });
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

export function Component1533({ id, depth, className, onSelect, label = 'Component 1533', initialMode = Mode1533.Compact }: Component1533Props) {
  const [mode, setMode] = useState<Mode1533>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1533(870, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1533.Compact ? Mode1533.Expanded : Mode1533.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1533.Hidden) return null;

  return (
    <section className={classNames('component-1533', className, mode === Mode1533.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1533.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4600 id={id + '-4600'} depth={depth + 1} onSelect={onSelect} />
        <Component4601 id={id + '-4601'} depth={depth + 1} onSelect={onSelect} />
        <Component4602 id={id + '-4602'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

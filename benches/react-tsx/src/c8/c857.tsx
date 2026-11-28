import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2572 } from '../c25/c2572';
import { Component2573 } from '../c25/c2573';
import { Component2574 } from '../c25/c2574';

interface Item857<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode857 { Compact, Expanded, Hidden }

export interface Component857Props extends BaseProps {
  label?: string;
  initialMode?: Mode857;
  children?: ReactNode;
}

function computeItems857(seed: number, size: number): Item857[] {
  const items: Item857[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 722) % 997 });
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

export function Component857({ id, depth, className, onSelect, label = 'Component 857', initialMode = Mode857.Compact }: Component857Props) {
  const [mode, setMode] = useState<Mode857>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems857(722, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode857.Compact ? Mode857.Expanded : Mode857.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode857.Hidden) return null;

  return (
    <section className={classNames('component-857', className, mode === Mode857.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode857.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2572 id={id + '-2572'} depth={depth + 1} onSelect={onSelect} />
        <Component2573 id={id + '-2573'} depth={depth + 1} onSelect={onSelect} />
        <Component2574 id={id + '-2574'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

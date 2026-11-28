import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component514 } from '../c5/c514';
import { Component515 } from '../c5/c515';
import { Component516 } from '../c5/c516';

interface Item171<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode171 { Compact, Expanded, Hidden }

export interface Component171Props extends BaseProps {
  label?: string;
  initialMode?: Mode171;
  children?: ReactNode;
}

function computeItems171(seed: number, size: number): Item171[] {
  const items: Item171[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 601) % 997 });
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

export function Component171({ id, depth, className, onSelect, label = 'Component 171', initialMode = Mode171.Compact }: Component171Props) {
  const [mode, setMode] = useState<Mode171>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems171(601, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode171.Compact ? Mode171.Expanded : Mode171.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode171.Hidden) return null;

  return (
    <section className={classNames('component-171', className, mode === Mode171.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode171.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component514 id={id + '-514'} depth={depth + 1} onSelect={onSelect} />
        <Component515 id={id + '-515'} depth={depth + 1} onSelect={onSelect} />
        <Component516 id={id + '-516'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

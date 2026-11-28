import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component559 } from '../c5/c559';
import { Component560 } from '../c5/c560';
import { Component561 } from '../c5/c561';

interface Item186<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode186 { Compact, Expanded, Hidden }

export interface Component186Props extends BaseProps {
  label?: string;
  initialMode?: Mode186;
  children?: ReactNode;
}

function computeItems186(seed: number, size: number): Item186[] {
  const items: Item186[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 925) % 997 });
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

export function Component186({ id, depth, className, onSelect, label = 'Component 186', initialMode = Mode186.Compact }: Component186Props) {
  const [mode, setMode] = useState<Mode186>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems186(925, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode186.Compact ? Mode186.Expanded : Mode186.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode186.Hidden) return null;

  return (
    <section className={classNames('component-186', className, mode === Mode186.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode186.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component559 id={id + '-559'} depth={depth + 1} onSelect={onSelect} />
        <Component560 id={id + '-560'} depth={depth + 1} onSelect={onSelect} />
        <Component561 id={id + '-561'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

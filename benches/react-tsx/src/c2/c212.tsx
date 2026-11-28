import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component637 } from '../c6/c637';
import { Component638 } from '../c6/c638';
import { Component639 } from '../c6/c639';

interface Item212<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode212 { Compact, Expanded, Hidden }

export interface Component212Props extends BaseProps {
  label?: string;
  initialMode?: Mode212;
  children?: ReactNode;
}

function computeItems212(seed: number, size: number): Item212[] {
  const items: Item212[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 42) % 997 });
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

export function Component212({ id, depth, className, onSelect, label = 'Component 212', initialMode = Mode212.Compact }: Component212Props) {
  const [mode, setMode] = useState<Mode212>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems212(42, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode212.Compact ? Mode212.Expanded : Mode212.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode212.Hidden) return null;

  return (
    <section className={classNames('component-212', className, mode === Mode212.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode212.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component637 id={id + '-637'} depth={depth + 1} onSelect={onSelect} />
        <Component638 id={id + '-638'} depth={depth + 1} onSelect={onSelect} />
        <Component639 id={id + '-639'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

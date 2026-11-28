import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3613 } from '../c36/c3613';
import { Component3614 } from '../c36/c3614';
import { Component3615 } from '../c36/c3615';

interface Item1204<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1204 { Compact, Expanded, Hidden }

export interface Component1204Props extends BaseProps {
  label?: string;
  initialMode?: Mode1204;
  children?: ReactNode;
}

function computeItems1204(seed: number, size: number): Item1204[] {
  const items: Item1204[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 351) % 997 });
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

export function Component1204({ id, depth, className, onSelect, label = 'Component 1204', initialMode = Mode1204.Compact }: Component1204Props) {
  const [mode, setMode] = useState<Mode1204>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1204(351, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1204.Compact ? Mode1204.Expanded : Mode1204.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1204.Hidden) return null;

  return (
    <section className={classNames('component-1204', className, mode === Mode1204.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1204.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3613 id={id + '-3613'} depth={depth + 1} onSelect={onSelect} />
        <Component3614 id={id + '-3614'} depth={depth + 1} onSelect={onSelect} />
        <Component3615 id={id + '-3615'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4471 } from '../c44/c4471';
import { Component4472 } from '../c44/c4472';
import { Component4473 } from '../c44/c4473';

interface Item1490<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1490 { Compact, Expanded, Hidden }

export interface Component1490Props extends BaseProps {
  label?: string;
  initialMode?: Mode1490;
  children?: ReactNode;
}

function computeItems1490(seed: number, size: number): Item1490[] {
  const items: Item1490[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 687) % 997 });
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

export function Component1490({ id, depth, className, onSelect, label = 'Component 1490', initialMode = Mode1490.Compact }: Component1490Props) {
  const [mode, setMode] = useState<Mode1490>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1490(687, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1490.Compact ? Mode1490.Expanded : Mode1490.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1490.Hidden) return null;

  return (
    <section className={classNames('component-1490', className, mode === Mode1490.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1490.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4471 id={id + '-4471'} depth={depth + 1} onSelect={onSelect} />
        <Component4472 id={id + '-4472'} depth={depth + 1} onSelect={onSelect} />
        <Component4473 id={id + '-4473'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

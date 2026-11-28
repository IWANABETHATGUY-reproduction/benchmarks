import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1030 } from '../c10/c1030';
import { Component1031 } from '../c10/c1031';
import { Component1032 } from '../c10/c1032';

interface Item343<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode343 { Compact, Expanded, Hidden }

export interface Component343Props extends BaseProps {
  label?: string;
  initialMode?: Mode343;
  children?: ReactNode;
}

function computeItems343(seed: number, size: number): Item343[] {
  const items: Item343[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 619) % 997 });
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

export function Component343({ id, depth, className, onSelect, label = 'Component 343', initialMode = Mode343.Compact }: Component343Props) {
  const [mode, setMode] = useState<Mode343>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems343(619, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode343.Compact ? Mode343.Expanded : Mode343.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode343.Hidden) return null;

  return (
    <section className={classNames('component-343', className, mode === Mode343.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode343.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1030 id={id + '-1030'} depth={depth + 1} onSelect={onSelect} />
        <Component1031 id={id + '-1031'} depth={depth + 1} onSelect={onSelect} />
        <Component1032 id={id + '-1032'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

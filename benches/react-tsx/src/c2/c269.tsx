import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component808 } from '../c8/c808';
import { Component809 } from '../c8/c809';
import { Component810 } from '../c8/c810';

interface Item269<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode269 { Compact, Expanded, Hidden }

export interface Component269Props extends BaseProps {
  label?: string;
  initialMode?: Mode269;
  children?: ReactNode;
}

function computeItems269(seed: number, size: number): Item269[] {
  const items: Item269[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 938) % 997 });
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

export function Component269({ id, depth, className, onSelect, label = 'Component 269', initialMode = Mode269.Compact }: Component269Props) {
  const [mode, setMode] = useState<Mode269>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems269(938, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode269.Compact ? Mode269.Expanded : Mode269.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode269.Hidden) return null;

  return (
    <section className={classNames('component-269', className, mode === Mode269.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode269.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component808 id={id + '-808'} depth={depth + 1} onSelect={onSelect} />
        <Component809 id={id + '-809'} depth={depth + 1} onSelect={onSelect} />
        <Component810 id={id + '-810'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

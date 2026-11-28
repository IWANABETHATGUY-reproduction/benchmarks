import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3097 } from '../c30/c3097';
import { Component3098 } from '../c30/c3098';
import { Component3099 } from '../c30/c3099';

interface Item1032<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1032 { Compact, Expanded, Hidden }

export interface Component1032Props extends BaseProps {
  label?: string;
  initialMode?: Mode1032;
  children?: ReactNode;
}

function computeItems1032(seed: number, size: number): Item1032[] {
  const items: Item1032[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 36) % 997 });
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

export function Component1032({ id, depth, className, onSelect, label = 'Component 1032', initialMode = Mode1032.Compact }: Component1032Props) {
  const [mode, setMode] = useState<Mode1032>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1032(36, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1032.Compact ? Mode1032.Expanded : Mode1032.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1032.Hidden) return null;

  return (
    <section className={classNames('component-1032', className, mode === Mode1032.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1032.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3097 id={id + '-3097'} depth={depth + 1} onSelect={onSelect} />
        <Component3098 id={id + '-3098'} depth={depth + 1} onSelect={onSelect} />
        <Component3099 id={id + '-3099'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

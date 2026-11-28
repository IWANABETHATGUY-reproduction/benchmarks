import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component88 } from './c88';
import { Component89 } from './c89';
import { Component90 } from './c90';

interface Item29<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode29 { Compact, Expanded, Hidden }

export interface Component29Props extends BaseProps {
  label?: string;
  initialMode?: Mode29;
  children?: ReactNode;
}

function computeItems29(seed: number, size: number): Item29[] {
  const items: Item29[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 546) % 997 });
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

export function Component29({ id, depth, className, onSelect, label = 'Component 29', initialMode = Mode29.Compact }: Component29Props) {
  const [mode, setMode] = useState<Mode29>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems29(546, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode29.Compact ? Mode29.Expanded : Mode29.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode29.Hidden) return null;

  return (
    <section className={classNames('component-29', className, mode === Mode29.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode29.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component88 id={id + '-88'} depth={depth + 1} onSelect={onSelect} />
        <Component89 id={id + '-89'} depth={depth + 1} onSelect={onSelect} />
        <Component90 id={id + '-90'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

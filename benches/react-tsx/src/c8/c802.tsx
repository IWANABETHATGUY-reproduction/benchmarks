import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2407 } from '../c24/c2407';
import { Component2408 } from '../c24/c2408';
import { Component2409 } from '../c24/c2409';

interface Item802<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode802 { Compact, Expanded, Hidden }

export interface Component802Props extends BaseProps {
  label?: string;
  initialMode?: Mode802;
  children?: ReactNode;
}

function computeItems802(seed: number, size: number): Item802[] {
  const items: Item802[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 20) % 997 });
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

export function Component802({ id, depth, className, onSelect, label = 'Component 802', initialMode = Mode802.Compact }: Component802Props) {
  const [mode, setMode] = useState<Mode802>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems802(20, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode802.Compact ? Mode802.Expanded : Mode802.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode802.Hidden) return null;

  return (
    <section className={classNames('component-802', className, mode === Mode802.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode802.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2407 id={id + '-2407'} depth={depth + 1} onSelect={onSelect} />
        <Component2408 id={id + '-2408'} depth={depth + 1} onSelect={onSelect} />
        <Component2409 id={id + '-2409'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

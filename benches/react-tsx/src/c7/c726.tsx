import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2179 } from '../c21/c2179';
import { Component2180 } from '../c21/c2180';
import { Component2181 } from '../c21/c2181';

interface Item726<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode726 { Compact, Expanded, Hidden }

export interface Component726Props extends BaseProps {
  label?: string;
  initialMode?: Mode726;
  children?: ReactNode;
}

function computeItems726(seed: number, size: number): Item726[] {
  const items: Item726[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 271) % 997 });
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

export function Component726({ id, depth, className, onSelect, label = 'Component 726', initialMode = Mode726.Compact }: Component726Props) {
  const [mode, setMode] = useState<Mode726>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems726(271, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode726.Compact ? Mode726.Expanded : Mode726.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode726.Hidden) return null;

  return (
    <section className={classNames('component-726', className, mode === Mode726.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode726.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2179 id={id + '-2179'} depth={depth + 1} onSelect={onSelect} />
        <Component2180 id={id + '-2180'} depth={depth + 1} onSelect={onSelect} />
        <Component2181 id={id + '-2181'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

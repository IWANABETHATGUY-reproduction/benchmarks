import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1153 } from '../c11/c1153';
import { Component1154 } from '../c11/c1154';
import { Component1155 } from '../c11/c1155';

interface Item384<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode384 { Compact, Expanded, Hidden }

export interface Component384Props extends BaseProps {
  label?: string;
  initialMode?: Mode384;
  children?: ReactNode;
}

function computeItems384(seed: number, size: number): Item384[] {
  const items: Item384[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 170) % 997 });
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

export function Component384({ id, depth, className, onSelect, label = 'Component 384', initialMode = Mode384.Compact }: Component384Props) {
  const [mode, setMode] = useState<Mode384>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems384(170, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode384.Compact ? Mode384.Expanded : Mode384.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode384.Hidden) return null;

  return (
    <section className={classNames('component-384', className, mode === Mode384.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode384.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1153 id={id + '-1153'} depth={depth + 1} onSelect={onSelect} />
        <Component1154 id={id + '-1154'} depth={depth + 1} onSelect={onSelect} />
        <Component1155 id={id + '-1155'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

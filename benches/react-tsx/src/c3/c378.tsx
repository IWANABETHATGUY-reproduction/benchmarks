import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1135 } from '../c11/c1135';
import { Component1136 } from '../c11/c1136';
import { Component1137 } from '../c11/c1137';

interface Item378<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode378 { Compact, Expanded, Hidden }

export interface Component378Props extends BaseProps {
  label?: string;
  initialMode?: Mode378;
  children?: ReactNode;
}

function computeItems378(seed: number, size: number): Item378[] {
  const items: Item378[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 306) % 997 });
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

export function Component378({ id, depth, className, onSelect, label = 'Component 378', initialMode = Mode378.Compact }: Component378Props) {
  const [mode, setMode] = useState<Mode378>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems378(306, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode378.Compact ? Mode378.Expanded : Mode378.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode378.Hidden) return null;

  return (
    <section className={classNames('component-378', className, mode === Mode378.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode378.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1135 id={id + '-1135'} depth={depth + 1} onSelect={onSelect} />
        <Component1136 id={id + '-1136'} depth={depth + 1} onSelect={onSelect} />
        <Component1137 id={id + '-1137'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

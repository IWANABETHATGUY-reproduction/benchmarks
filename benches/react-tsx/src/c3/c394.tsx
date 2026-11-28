import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1183 } from '../c11/c1183';
import { Component1184 } from '../c11/c1184';
import { Component1185 } from '../c11/c1185';

interface Item394<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode394 { Compact, Expanded, Hidden }

export interface Component394Props extends BaseProps {
  label?: string;
  initialMode?: Mode394;
  children?: ReactNode;
}

function computeItems394(seed: number, size: number): Item394[] {
  const items: Item394[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 376) % 997 });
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

export function Component394({ id, depth, className, onSelect, label = 'Component 394', initialMode = Mode394.Compact }: Component394Props) {
  const [mode, setMode] = useState<Mode394>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems394(376, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode394.Compact ? Mode394.Expanded : Mode394.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode394.Hidden) return null;

  return (
    <section className={classNames('component-394', className, mode === Mode394.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode394.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1183 id={id + '-1183'} depth={depth + 1} onSelect={onSelect} />
        <Component1184 id={id + '-1184'} depth={depth + 1} onSelect={onSelect} />
        <Component1185 id={id + '-1185'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

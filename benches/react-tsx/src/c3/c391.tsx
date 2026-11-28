import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1174 } from '../c11/c1174';
import { Component1175 } from '../c11/c1175';
import { Component1176 } from '../c11/c1176';

interface Item391<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode391 { Compact, Expanded, Hidden }

export interface Component391Props extends BaseProps {
  label?: string;
  initialMode?: Mode391;
  children?: ReactNode;
}

function computeItems391(seed: number, size: number): Item391[] {
  const items: Item391[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 354) % 997 });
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

export function Component391({ id, depth, className, onSelect, label = 'Component 391', initialMode = Mode391.Compact }: Component391Props) {
  const [mode, setMode] = useState<Mode391>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems391(354, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode391.Compact ? Mode391.Expanded : Mode391.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode391.Hidden) return null;

  return (
    <section className={classNames('component-391', className, mode === Mode391.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode391.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1174 id={id + '-1174'} depth={depth + 1} onSelect={onSelect} />
        <Component1175 id={id + '-1175'} depth={depth + 1} onSelect={onSelect} />
        <Component1176 id={id + '-1176'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

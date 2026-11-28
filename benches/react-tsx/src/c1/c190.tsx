import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component571 } from '../c5/c571';
import { Component572 } from '../c5/c572';
import { Component573 } from '../c5/c573';

interface Item190<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode190 { Compact, Expanded, Hidden }

export interface Component190Props extends BaseProps {
  label?: string;
  initialMode?: Mode190;
  children?: ReactNode;
}

function computeItems190(seed: number, size: number): Item190[] {
  const items: Item190[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 680) % 997 });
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

export function Component190({ id, depth, className, onSelect, label = 'Component 190', initialMode = Mode190.Compact }: Component190Props) {
  const [mode, setMode] = useState<Mode190>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems190(680, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode190.Compact ? Mode190.Expanded : Mode190.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode190.Hidden) return null;

  return (
    <section className={classNames('component-190', className, mode === Mode190.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode190.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component571 id={id + '-571'} depth={depth + 1} onSelect={onSelect} />
        <Component572 id={id + '-572'} depth={depth + 1} onSelect={onSelect} />
        <Component573 id={id + '-573'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component100 } from '../c1/c100';
import { Component101 } from '../c1/c101';
import { Component102 } from '../c1/c102';

interface Item33<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode33 { Compact, Expanded, Hidden }

export interface Component33Props extends BaseProps {
  label?: string;
  initialMode?: Mode33;
  children?: ReactNode;
}

function computeItems33(seed: number, size: number): Item33[] {
  const items: Item33[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 454) % 997 });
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

export function Component33({ id, depth, className, onSelect, label = 'Component 33', initialMode = Mode33.Compact }: Component33Props) {
  const [mode, setMode] = useState<Mode33>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems33(454, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode33.Compact ? Mode33.Expanded : Mode33.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode33.Hidden) return null;

  return (
    <section className={classNames('component-33', className, mode === Mode33.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode33.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component100 id={id + '-100'} depth={depth + 1} onSelect={onSelect} />
        <Component101 id={id + '-101'} depth={depth + 1} onSelect={onSelect} />
        <Component102 id={id + '-102'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

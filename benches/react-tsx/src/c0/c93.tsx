import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component280 } from '../c2/c280';
import { Component281 } from '../c2/c281';
import { Component282 } from '../c2/c282';

interface Item93<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode93 { Compact, Expanded, Hidden }

export interface Component93Props extends BaseProps {
  label?: string;
  initialMode?: Mode93;
  children?: ReactNode;
}

function computeItems93(seed: number, size: number): Item93[] {
  const items: Item93[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 549) % 997 });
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

export function Component93({ id, depth, className, onSelect, label = 'Component 93', initialMode = Mode93.Compact }: Component93Props) {
  const [mode, setMode] = useState<Mode93>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems93(549, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode93.Compact ? Mode93.Expanded : Mode93.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode93.Hidden) return null;

  return (
    <section className={classNames('component-93', className, mode === Mode93.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode93.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component280 id={id + '-280'} depth={depth + 1} onSelect={onSelect} />
        <Component281 id={id + '-281'} depth={depth + 1} onSelect={onSelect} />
        <Component282 id={id + '-282'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

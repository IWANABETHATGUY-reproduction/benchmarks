import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component388 } from '../c3/c388';
import { Component389 } from '../c3/c389';
import { Component390 } from '../c3/c390';

interface Item129<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode129 { Compact, Expanded, Hidden }

export interface Component129Props extends BaseProps {
  label?: string;
  initialMode?: Mode129;
  children?: ReactNode;
}

function computeItems129(seed: number, size: number): Item129[] {
  const items: Item129[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 312) % 997 });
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

export function Component129({ id, depth, className, onSelect, label = 'Component 129', initialMode = Mode129.Compact }: Component129Props) {
  const [mode, setMode] = useState<Mode129>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems129(312, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode129.Compact ? Mode129.Expanded : Mode129.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode129.Hidden) return null;

  return (
    <section className={classNames('component-129', className, mode === Mode129.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode129.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component388 id={id + '-388'} depth={depth + 1} onSelect={onSelect} />
        <Component389 id={id + '-389'} depth={depth + 1} onSelect={onSelect} />
        <Component390 id={id + '-390'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

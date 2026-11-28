import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1585 } from '../c15/c1585';
import { Component1586 } from '../c15/c1586';
import { Component1587 } from '../c15/c1587';

interface Item528<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode528 { Compact, Expanded, Hidden }

export interface Component528Props extends BaseProps {
  label?: string;
  initialMode?: Mode528;
  children?: ReactNode;
}

function computeItems528(seed: number, size: number): Item528[] {
  const items: Item528[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 684) % 997 });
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

export function Component528({ id, depth, className, onSelect, label = 'Component 528', initialMode = Mode528.Compact }: Component528Props) {
  const [mode, setMode] = useState<Mode528>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems528(684, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode528.Compact ? Mode528.Expanded : Mode528.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode528.Hidden) return null;

  return (
    <section className={classNames('component-528', className, mode === Mode528.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode528.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1585 id={id + '-1585'} depth={depth + 1} onSelect={onSelect} />
        <Component1586 id={id + '-1586'} depth={depth + 1} onSelect={onSelect} />
        <Component1587 id={id + '-1587'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

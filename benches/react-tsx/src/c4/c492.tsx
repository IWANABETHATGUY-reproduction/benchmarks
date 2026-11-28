import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1477 } from '../c14/c1477';
import { Component1478 } from '../c14/c1478';
import { Component1479 } from '../c14/c1479';

interface Item492<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode492 { Compact, Expanded, Hidden }

export interface Component492Props extends BaseProps {
  label?: string;
  initialMode?: Mode492;
  children?: ReactNode;
}

function computeItems492(seed: number, size: number): Item492[] {
  const items: Item492[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 642) % 997 });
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

export function Component492({ id, depth, className, onSelect, label = 'Component 492', initialMode = Mode492.Compact }: Component492Props) {
  const [mode, setMode] = useState<Mode492>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems492(642, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode492.Compact ? Mode492.Expanded : Mode492.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode492.Hidden) return null;

  return (
    <section className={classNames('component-492', className, mode === Mode492.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode492.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1477 id={id + '-1477'} depth={depth + 1} onSelect={onSelect} />
        <Component1478 id={id + '-1478'} depth={depth + 1} onSelect={onSelect} />
        <Component1479 id={id + '-1479'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

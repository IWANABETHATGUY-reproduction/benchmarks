import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component919 } from '../c9/c919';
import { Component920 } from '../c9/c920';
import { Component921 } from '../c9/c921';

interface Item306<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode306 { Compact, Expanded, Hidden }

export interface Component306Props extends BaseProps {
  label?: string;
  initialMode?: Mode306;
  children?: ReactNode;
}

function computeItems306(seed: number, size: number): Item306[] {
  const items: Item306[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 953) % 997 });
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

export function Component306({ id, depth, className, onSelect, label = 'Component 306', initialMode = Mode306.Compact }: Component306Props) {
  const [mode, setMode] = useState<Mode306>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems306(953, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode306.Compact ? Mode306.Expanded : Mode306.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode306.Hidden) return null;

  return (
    <section className={classNames('component-306', className, mode === Mode306.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode306.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component919 id={id + '-919'} depth={depth + 1} onSelect={onSelect} />
        <Component920 id={id + '-920'} depth={depth + 1} onSelect={onSelect} />
        <Component921 id={id + '-921'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

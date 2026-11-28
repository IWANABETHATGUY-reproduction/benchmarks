import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component952 } from '../c9/c952';
import { Component953 } from '../c9/c953';
import { Component954 } from '../c9/c954';

interface Item317<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode317 { Compact, Expanded, Hidden }

export interface Component317Props extends BaseProps {
  label?: string;
  initialMode?: Mode317;
  children?: ReactNode;
}

function computeItems317(seed: number, size: number): Item317[] {
  const items: Item317[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 780) % 997 });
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

export function Component317({ id, depth, className, onSelect, label = 'Component 317', initialMode = Mode317.Compact }: Component317Props) {
  const [mode, setMode] = useState<Mode317>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems317(780, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode317.Compact ? Mode317.Expanded : Mode317.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode317.Hidden) return null;

  return (
    <section className={classNames('component-317', className, mode === Mode317.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode317.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component952 id={id + '-952'} depth={depth + 1} onSelect={onSelect} />
        <Component953 id={id + '-953'} depth={depth + 1} onSelect={onSelect} />
        <Component954 id={id + '-954'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

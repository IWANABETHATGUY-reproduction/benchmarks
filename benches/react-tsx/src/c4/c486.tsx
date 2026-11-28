import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1459 } from '../c14/c1459';
import { Component1460 } from '../c14/c1460';
import { Component1461 } from '../c14/c1461';

interface Item486<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode486 { Compact, Expanded, Hidden }

export interface Component486Props extends BaseProps {
  label?: string;
  initialMode?: Mode486;
  children?: ReactNode;
}

function computeItems486(seed: number, size: number): Item486[] {
  const items: Item486[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 550) % 997 });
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

export function Component486({ id, depth, className, onSelect, label = 'Component 486', initialMode = Mode486.Compact }: Component486Props) {
  const [mode, setMode] = useState<Mode486>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems486(550, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode486.Compact ? Mode486.Expanded : Mode486.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode486.Hidden) return null;

  return (
    <section className={classNames('component-486', className, mode === Mode486.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode486.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1459 id={id + '-1459'} depth={depth + 1} onSelect={onSelect} />
        <Component1460 id={id + '-1460'} depth={depth + 1} onSelect={onSelect} />
        <Component1461 id={id + '-1461'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

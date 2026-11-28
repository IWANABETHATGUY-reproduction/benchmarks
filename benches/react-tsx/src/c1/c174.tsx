import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component523 } from '../c5/c523';
import { Component524 } from '../c5/c524';
import { Component525 } from '../c5/c525';

interface Item174<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode174 { Compact, Expanded, Hidden }

export interface Component174Props extends BaseProps {
  label?: string;
  initialMode?: Mode174;
  children?: ReactNode;
}

function computeItems174(seed: number, size: number): Item174[] {
  const items: Item174[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 540) % 997 });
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

export function Component174({ id, depth, className, onSelect, label = 'Component 174', initialMode = Mode174.Compact }: Component174Props) {
  const [mode, setMode] = useState<Mode174>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems174(540, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode174.Compact ? Mode174.Expanded : Mode174.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode174.Hidden) return null;

  return (
    <section className={classNames('component-174', className, mode === Mode174.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode174.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component523 id={id + '-523'} depth={depth + 1} onSelect={onSelect} />
        <Component524 id={id + '-524'} depth={depth + 1} onSelect={onSelect} />
        <Component525 id={id + '-525'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

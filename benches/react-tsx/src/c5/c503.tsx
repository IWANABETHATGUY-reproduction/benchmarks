import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1510 } from '../c15/c1510';
import { Component1511 } from '../c15/c1511';
import { Component1512 } from '../c15/c1512';

interface Item503<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode503 { Compact, Expanded, Hidden }

export interface Component503Props extends BaseProps {
  label?: string;
  initialMode?: Mode503;
  children?: ReactNode;
}

function computeItems503(seed: number, size: number): Item503[] {
  const items: Item503[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 845) % 997 });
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

export function Component503({ id, depth, className, onSelect, label = 'Component 503', initialMode = Mode503.Compact }: Component503Props) {
  const [mode, setMode] = useState<Mode503>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems503(845, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode503.Compact ? Mode503.Expanded : Mode503.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode503.Hidden) return null;

  return (
    <section className={classNames('component-503', className, mode === Mode503.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode503.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1510 id={id + '-1510'} depth={depth + 1} onSelect={onSelect} />
        <Component1511 id={id + '-1511'} depth={depth + 1} onSelect={onSelect} />
        <Component1512 id={id + '-1512'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1876 } from '../c18/c1876';
import { Component1877 } from '../c18/c1877';
import { Component1878 } from '../c18/c1878';

interface Item625<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode625 { Compact, Expanded, Hidden }

export interface Component625Props extends BaseProps {
  label?: string;
  initialMode?: Mode625;
  children?: ReactNode;
}

function computeItems625(seed: number, size: number): Item625[] {
  const items: Item625[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 593) % 997 });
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

export function Component625({ id, depth, className, onSelect, label = 'Component 625', initialMode = Mode625.Compact }: Component625Props) {
  const [mode, setMode] = useState<Mode625>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems625(593, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode625.Compact ? Mode625.Expanded : Mode625.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode625.Hidden) return null;

  return (
    <section className={classNames('component-625', className, mode === Mode625.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode625.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1876 id={id + '-1876'} depth={depth + 1} onSelect={onSelect} />
        <Component1877 id={id + '-1877'} depth={depth + 1} onSelect={onSelect} />
        <Component1878 id={id + '-1878'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

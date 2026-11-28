import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1513 } from '../c15/c1513';
import { Component1514 } from '../c15/c1514';
import { Component1515 } from '../c15/c1515';

interface Item504<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode504 { Compact, Expanded, Hidden }

export interface Component504Props extends BaseProps {
  label?: string;
  initialMode?: Mode504;
  children?: ReactNode;
}

function computeItems504(seed: number, size: number): Item504[] {
  const items: Item504[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 825) % 997 });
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

export function Component504({ id, depth, className, onSelect, label = 'Component 504', initialMode = Mode504.Compact }: Component504Props) {
  const [mode, setMode] = useState<Mode504>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems504(825, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode504.Compact ? Mode504.Expanded : Mode504.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode504.Hidden) return null;

  return (
    <section className={classNames('component-504', className, mode === Mode504.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode504.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1513 id={id + '-1513'} depth={depth + 1} onSelect={onSelect} />
        <Component1514 id={id + '-1514'} depth={depth + 1} onSelect={onSelect} />
        <Component1515 id={id + '-1515'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

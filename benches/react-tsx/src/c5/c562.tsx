import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1687 } from '../c16/c1687';
import { Component1688 } from '../c16/c1688';
import { Component1689 } from '../c16/c1689';

interface Item562<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode562 { Compact, Expanded, Hidden }

export interface Component562Props extends BaseProps {
  label?: string;
  initialMode?: Mode562;
  children?: ReactNode;
}

function computeItems562(seed: number, size: number): Item562[] {
  const items: Item562[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 3) % 997 });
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

export function Component562({ id, depth, className, onSelect, label = 'Component 562', initialMode = Mode562.Compact }: Component562Props) {
  const [mode, setMode] = useState<Mode562>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems562(3, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode562.Compact ? Mode562.Expanded : Mode562.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode562.Hidden) return null;

  return (
    <section className={classNames('component-562', className, mode === Mode562.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode562.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1687 id={id + '-1687'} depth={depth + 1} onSelect={onSelect} />
        <Component1688 id={id + '-1688'} depth={depth + 1} onSelect={onSelect} />
        <Component1689 id={id + '-1689'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

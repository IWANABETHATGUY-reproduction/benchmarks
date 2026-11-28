import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1996 } from '../c19/c1996';
import { Component1997 } from '../c19/c1997';
import { Component1998 } from '../c19/c1998';

interface Item665<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode665 { Compact, Expanded, Hidden }

export interface Component665Props extends BaseProps {
  label?: string;
  initialMode?: Mode665;
  children?: ReactNode;
}

function computeItems665(seed: number, size: number): Item665[] {
  const items: Item665[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 926) % 997 });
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

export function Component665({ id, depth, className, onSelect, label = 'Component 665', initialMode = Mode665.Compact }: Component665Props) {
  const [mode, setMode] = useState<Mode665>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems665(926, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode665.Compact ? Mode665.Expanded : Mode665.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode665.Hidden) return null;

  return (
    <section className={classNames('component-665', className, mode === Mode665.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode665.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1996 id={id + '-1996'} depth={depth + 1} onSelect={onSelect} />
        <Component1997 id={id + '-1997'} depth={depth + 1} onSelect={onSelect} />
        <Component1998 id={id + '-1998'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

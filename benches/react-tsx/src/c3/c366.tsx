import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1099 } from '../c10/c1099';
import { Component1100 } from '../c11/c1100';
import { Component1101 } from '../c11/c1101';

interface Item366<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode366 { Compact, Expanded, Hidden }

export interface Component366Props extends BaseProps {
  label?: string;
  initialMode?: Mode366;
  children?: ReactNode;
}

function computeItems366(seed: number, size: number): Item366[] {
  const items: Item366[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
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

export function Component366({ id, depth, className, onSelect, label = 'Component 366', initialMode = Mode366.Compact }: Component366Props) {
  const [mode, setMode] = useState<Mode366>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems366(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode366.Compact ? Mode366.Expanded : Mode366.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode366.Hidden) return null;

  return (
    <section className={classNames('component-366', className, mode === Mode366.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode366.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1099 id={id + '-1099'} depth={depth + 1} onSelect={onSelect} />
        <Component1100 id={id + '-1100'} depth={depth + 1} onSelect={onSelect} />
        <Component1101 id={id + '-1101'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

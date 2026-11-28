import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1723 } from '../c17/c1723';
import { Component1724 } from '../c17/c1724';
import { Component1725 } from '../c17/c1725';

interface Item574<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode574 { Compact, Expanded, Hidden }

export interface Component574Props extends BaseProps {
  label?: string;
  initialMode?: Mode574;
  children?: ReactNode;
}

function computeItems574(seed: number, size: number): Item574[] {
  const items: Item574[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 399) % 997 });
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

export function Component574({ id, depth, className, onSelect, label = 'Component 574', initialMode = Mode574.Compact }: Component574Props) {
  const [mode, setMode] = useState<Mode574>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems574(399, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode574.Compact ? Mode574.Expanded : Mode574.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode574.Hidden) return null;

  return (
    <section className={classNames('component-574', className, mode === Mode574.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode574.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1723 id={id + '-1723'} depth={depth + 1} onSelect={onSelect} />
        <Component1724 id={id + '-1724'} depth={depth + 1} onSelect={onSelect} />
        <Component1725 id={id + '-1725'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

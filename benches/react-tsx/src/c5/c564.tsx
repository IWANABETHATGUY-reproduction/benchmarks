import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1693 } from '../c16/c1693';
import { Component1694 } from '../c16/c1694';
import { Component1695 } from '../c16/c1695';

interface Item564<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode564 { Compact, Expanded, Hidden }

export interface Component564Props extends BaseProps {
  label?: string;
  initialMode?: Mode564;
  children?: ReactNode;
}

function computeItems564(seed: number, size: number): Item564[] {
  const items: Item564[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 959) % 997 });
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

export function Component564({ id, depth, className, onSelect, label = 'Component 564', initialMode = Mode564.Compact }: Component564Props) {
  const [mode, setMode] = useState<Mode564>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems564(959, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode564.Compact ? Mode564.Expanded : Mode564.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode564.Hidden) return null;

  return (
    <section className={classNames('component-564', className, mode === Mode564.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode564.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1693 id={id + '-1693'} depth={depth + 1} onSelect={onSelect} />
        <Component1694 id={id + '-1694'} depth={depth + 1} onSelect={onSelect} />
        <Component1695 id={id + '-1695'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

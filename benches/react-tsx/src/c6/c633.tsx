import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1900 } from '../c19/c1900';
import { Component1901 } from '../c19/c1901';
import { Component1902 } from '../c19/c1902';

interface Item633<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode633 { Compact, Expanded, Hidden }

export interface Component633Props extends BaseProps {
  label?: string;
  initialMode?: Mode633;
  children?: ReactNode;
}

function computeItems633(seed: number, size: number): Item633[] {
  const items: Item633[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 961) % 997 });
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

export function Component633({ id, depth, className, onSelect, label = 'Component 633', initialMode = Mode633.Compact }: Component633Props) {
  const [mode, setMode] = useState<Mode633>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems633(961, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode633.Compact ? Mode633.Expanded : Mode633.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode633.Hidden) return null;

  return (
    <section className={classNames('component-633', className, mode === Mode633.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode633.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1900 id={id + '-1900'} depth={depth + 1} onSelect={onSelect} />
        <Component1901 id={id + '-1901'} depth={depth + 1} onSelect={onSelect} />
        <Component1902 id={id + '-1902'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

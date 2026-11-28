import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1903 } from '../c19/c1903';
import { Component1904 } from '../c19/c1904';
import { Component1905 } from '../c19/c1905';

interface Item634<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode634 { Compact, Expanded, Hidden }

export interface Component634Props extends BaseProps {
  label?: string;
  initialMode?: Mode634;
  children?: ReactNode;
}

function computeItems634(seed: number, size: number): Item634[] {
  const items: Item634[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 652) % 997 });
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

export function Component634({ id, depth, className, onSelect, label = 'Component 634', initialMode = Mode634.Compact }: Component634Props) {
  const [mode, setMode] = useState<Mode634>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems634(652, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode634.Compact ? Mode634.Expanded : Mode634.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode634.Hidden) return null;

  return (
    <section className={classNames('component-634', className, mode === Mode634.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode634.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1903 id={id + '-1903'} depth={depth + 1} onSelect={onSelect} />
        <Component1904 id={id + '-1904'} depth={depth + 1} onSelect={onSelect} />
        <Component1905 id={id + '-1905'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

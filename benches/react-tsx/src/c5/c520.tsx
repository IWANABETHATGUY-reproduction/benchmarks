import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1561 } from '../c15/c1561';
import { Component1562 } from '../c15/c1562';
import { Component1563 } from '../c15/c1563';

interface Item520<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode520 { Compact, Expanded, Hidden }

export interface Component520Props extends BaseProps {
  label?: string;
  initialMode?: Mode520;
  children?: ReactNode;
}

function computeItems520(seed: number, size: number): Item520[] {
  const items: Item520[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 45) % 997 });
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

export function Component520({ id, depth, className, onSelect, label = 'Component 520', initialMode = Mode520.Compact }: Component520Props) {
  const [mode, setMode] = useState<Mode520>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems520(45, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode520.Compact ? Mode520.Expanded : Mode520.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode520.Hidden) return null;

  return (
    <section className={classNames('component-520', className, mode === Mode520.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode520.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1561 id={id + '-1561'} depth={depth + 1} onSelect={onSelect} />
        <Component1562 id={id + '-1562'} depth={depth + 1} onSelect={onSelect} />
        <Component1563 id={id + '-1563'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

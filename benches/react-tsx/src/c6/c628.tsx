import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1885 } from '../c18/c1885';
import { Component1886 } from '../c18/c1886';
import { Component1887 } from '../c18/c1887';

interface Item628<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode628 { Compact, Expanded, Hidden }

export interface Component628Props extends BaseProps {
  label?: string;
  initialMode?: Mode628;
  children?: ReactNode;
}

function computeItems628(seed: number, size: number): Item628[] {
  const items: Item628[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 666) % 997 });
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

export function Component628({ id, depth, className, onSelect, label = 'Component 628', initialMode = Mode628.Compact }: Component628Props) {
  const [mode, setMode] = useState<Mode628>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems628(666, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode628.Compact ? Mode628.Expanded : Mode628.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode628.Hidden) return null;

  return (
    <section className={classNames('component-628', className, mode === Mode628.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode628.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1885 id={id + '-1885'} depth={depth + 1} onSelect={onSelect} />
        <Component1886 id={id + '-1886'} depth={depth + 1} onSelect={onSelect} />
        <Component1887 id={id + '-1887'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

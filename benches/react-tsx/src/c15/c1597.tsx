import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4792 } from '../c47/c4792';
import { Component4793 } from '../c47/c4793';
import { Component4794 } from '../c47/c4794';

interface Item1597<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1597 { Compact, Expanded, Hidden }

export interface Component1597Props extends BaseProps {
  label?: string;
  initialMode?: Mode1597;
  children?: ReactNode;
}

function computeItems1597(seed: number, size: number): Item1597[] {
  const items: Item1597[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 423) % 997 });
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

export function Component1597({ id, depth, className, onSelect, label = 'Component 1597', initialMode = Mode1597.Compact }: Component1597Props) {
  const [mode, setMode] = useState<Mode1597>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1597(423, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1597.Compact ? Mode1597.Expanded : Mode1597.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1597.Hidden) return null;

  return (
    <section className={classNames('component-1597', className, mode === Mode1597.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1597.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4792 id={id + '-4792'} depth={depth + 1} onSelect={onSelect} />
        <Component4793 id={id + '-4793'} depth={depth + 1} onSelect={onSelect} />
        <Component4794 id={id + '-4794'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

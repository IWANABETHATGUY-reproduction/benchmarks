import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component931 } from '../c9/c931';
import { Component932 } from '../c9/c932';
import { Component933 } from '../c9/c933';

interface Item310<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode310 { Compact, Expanded, Hidden }

export interface Component310Props extends BaseProps {
  label?: string;
  initialMode?: Mode310;
  children?: ReactNode;
}

function computeItems310(seed: number, size: number): Item310[] {
  const items: Item310[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 111) % 997 });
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

export function Component310({ id, depth, className, onSelect, label = 'Component 310', initialMode = Mode310.Compact }: Component310Props) {
  const [mode, setMode] = useState<Mode310>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems310(111, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode310.Compact ? Mode310.Expanded : Mode310.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode310.Hidden) return null;

  return (
    <section className={classNames('component-310', className, mode === Mode310.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode310.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component931 id={id + '-931'} depth={depth + 1} onSelect={onSelect} />
        <Component932 id={id + '-932'} depth={depth + 1} onSelect={onSelect} />
        <Component933 id={id + '-933'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

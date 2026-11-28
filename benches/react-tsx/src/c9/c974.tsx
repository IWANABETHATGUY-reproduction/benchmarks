import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2923 } from '../c29/c2923';
import { Component2924 } from '../c29/c2924';
import { Component2925 } from '../c29/c2925';

interface Item974<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode974 { Compact, Expanded, Hidden }

export interface Component974Props extends BaseProps {
  label?: string;
  initialMode?: Mode974;
  children?: ReactNode;
}

function computeItems974(seed: number, size: number): Item974[] {
  const items: Item974[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 456) % 997 });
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

export function Component974({ id, depth, className, onSelect, label = 'Component 974', initialMode = Mode974.Compact }: Component974Props) {
  const [mode, setMode] = useState<Mode974>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems974(456, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode974.Compact ? Mode974.Expanded : Mode974.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode974.Hidden) return null;

  return (
    <section className={classNames('component-974', className, mode === Mode974.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode974.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2923 id={id + '-2923'} depth={depth + 1} onSelect={onSelect} />
        <Component2924 id={id + '-2924'} depth={depth + 1} onSelect={onSelect} />
        <Component2925 id={id + '-2925'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

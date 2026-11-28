import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1936 } from '../c19/c1936';
import { Component1937 } from '../c19/c1937';
import { Component1938 } from '../c19/c1938';

interface Item645<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode645 { Compact, Expanded, Hidden }

export interface Component645Props extends BaseProps {
  label?: string;
  initialMode?: Mode645;
  children?: ReactNode;
}

function computeItems645(seed: number, size: number): Item645[] {
  const items: Item645[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 912) % 997 });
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

export function Component645({ id, depth, className, onSelect, label = 'Component 645', initialMode = Mode645.Compact }: Component645Props) {
  const [mode, setMode] = useState<Mode645>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems645(912, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode645.Compact ? Mode645.Expanded : Mode645.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode645.Hidden) return null;

  return (
    <section className={classNames('component-645', className, mode === Mode645.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode645.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1936 id={id + '-1936'} depth={depth + 1} onSelect={onSelect} />
        <Component1937 id={id + '-1937'} depth={depth + 1} onSelect={onSelect} />
        <Component1938 id={id + '-1938'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

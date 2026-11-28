import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4936 } from '../c49/c4936';
import { Component4937 } from '../c49/c4937';
import { Component4938 } from '../c49/c4938';

interface Item1645<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1645 { Compact, Expanded, Hidden }

export interface Component1645Props extends BaseProps {
  label?: string;
  initialMode?: Mode1645;
  children?: ReactNode;
}

function computeItems1645(seed: number, size: number): Item1645[] {
  const items: Item1645[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 378) % 997 });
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

export function Component1645({ id, depth, className, onSelect, label = 'Component 1645', initialMode = Mode1645.Compact }: Component1645Props) {
  const [mode, setMode] = useState<Mode1645>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1645(378, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1645.Compact ? Mode1645.Expanded : Mode1645.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1645.Hidden) return null;

  return (
    <section className={classNames('component-1645', className, mode === Mode1645.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1645.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4936 id={id + '-4936'} depth={depth + 1} onSelect={onSelect} />
        <Component4937 id={id + '-4937'} depth={depth + 1} onSelect={onSelect} />
        <Component4938 id={id + '-4938'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

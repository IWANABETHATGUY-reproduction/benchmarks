import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3010 } from '../c30/c3010';
import { Component3011 } from '../c30/c3011';
import { Component3012 } from '../c30/c3012';

interface Item1003<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1003 { Compact, Expanded, Hidden }

export interface Component1003Props extends BaseProps {
  label?: string;
  initialMode?: Mode1003;
  children?: ReactNode;
}

function computeItems1003(seed: number, size: number): Item1003[] {
  const items: Item1003[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 134) % 997 });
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

export function Component1003({ id, depth, className, onSelect, label = 'Component 1003', initialMode = Mode1003.Compact }: Component1003Props) {
  const [mode, setMode] = useState<Mode1003>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1003(134, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1003.Compact ? Mode1003.Expanded : Mode1003.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1003.Hidden) return null;

  return (
    <section className={classNames('component-1003', className, mode === Mode1003.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1003.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3010 id={id + '-3010'} depth={depth + 1} onSelect={onSelect} />
        <Component3011 id={id + '-3011'} depth={depth + 1} onSelect={onSelect} />
        <Component3012 id={id + '-3012'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

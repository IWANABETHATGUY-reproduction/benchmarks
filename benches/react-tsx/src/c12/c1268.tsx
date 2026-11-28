import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3805 } from '../c38/c3805';
import { Component3806 } from '../c38/c3806';
import { Component3807 } from '../c38/c3807';

interface Item1268<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1268 { Compact, Expanded, Hidden }

export interface Component1268Props extends BaseProps {
  label?: string;
  initialMode?: Mode1268;
  children?: ReactNode;
}

function computeItems1268(seed: number, size: number): Item1268[] {
  const items: Item1268[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 876) % 997 });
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

export function Component1268({ id, depth, className, onSelect, label = 'Component 1268', initialMode = Mode1268.Compact }: Component1268Props) {
  const [mode, setMode] = useState<Mode1268>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1268(876, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1268.Compact ? Mode1268.Expanded : Mode1268.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1268.Hidden) return null;

  return (
    <section className={classNames('component-1268', className, mode === Mode1268.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1268.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3805 id={id + '-3805'} depth={depth + 1} onSelect={onSelect} />
        <Component3806 id={id + '-3806'} depth={depth + 1} onSelect={onSelect} />
        <Component3807 id={id + '-3807'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

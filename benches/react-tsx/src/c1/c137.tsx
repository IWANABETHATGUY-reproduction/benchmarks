import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component412 } from '../c4/c412';
import { Component413 } from '../c4/c413';
import { Component414 } from '../c4/c414';

interface Item137<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode137 { Compact, Expanded, Hidden }

export interface Component137Props extends BaseProps {
  label?: string;
  initialMode?: Mode137;
  children?: ReactNode;
}

function computeItems137(seed: number, size: number): Item137[] {
  const items: Item137[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 204) % 997 });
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

export function Component137({ id, depth, className, onSelect, label = 'Component 137', initialMode = Mode137.Compact }: Component137Props) {
  const [mode, setMode] = useState<Mode137>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems137(204, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode137.Compact ? Mode137.Expanded : Mode137.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode137.Hidden) return null;

  return (
    <section className={classNames('component-137', className, mode === Mode137.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode137.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component412 id={id + '-412'} depth={depth + 1} onSelect={onSelect} />
        <Component413 id={id + '-413'} depth={depth + 1} onSelect={onSelect} />
        <Component414 id={id + '-414'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

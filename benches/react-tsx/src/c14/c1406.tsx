import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4219 } from '../c42/c4219';
import { Component4220 } from '../c42/c4220';
import { Component4221 } from '../c42/c4221';

interface Item1406<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1406 { Compact, Expanded, Hidden }

export interface Component1406Props extends BaseProps {
  label?: string;
  initialMode?: Mode1406;
  children?: ReactNode;
}

function computeItems1406(seed: number, size: number): Item1406[] {
  const items: Item1406[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 415) % 997 });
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

export function Component1406({ id, depth, className, onSelect, label = 'Component 1406', initialMode = Mode1406.Compact }: Component1406Props) {
  const [mode, setMode] = useState<Mode1406>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1406(415, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1406.Compact ? Mode1406.Expanded : Mode1406.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1406.Hidden) return null;

  return (
    <section className={classNames('component-1406', className, mode === Mode1406.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1406.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4219 id={id + '-4219'} depth={depth + 1} onSelect={onSelect} />
        <Component4220 id={id + '-4220'} depth={depth + 1} onSelect={onSelect} />
        <Component4221 id={id + '-4221'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

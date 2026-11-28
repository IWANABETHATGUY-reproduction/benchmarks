import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3829 } from '../c38/c3829';
import { Component3830 } from '../c38/c3830';
import { Component3831 } from '../c38/c3831';

interface Item1276<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1276 { Compact, Expanded, Hidden }

export interface Component1276Props extends BaseProps {
  label?: string;
  initialMode?: Mode1276;
  children?: ReactNode;
}

function computeItems1276(seed: number, size: number): Item1276[] {
  const items: Item1276[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 79) % 997 });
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

export function Component1276({ id, depth, className, onSelect, label = 'Component 1276', initialMode = Mode1276.Compact }: Component1276Props) {
  const [mode, setMode] = useState<Mode1276>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1276(79, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1276.Compact ? Mode1276.Expanded : Mode1276.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1276.Hidden) return null;

  return (
    <section className={classNames('component-1276', className, mode === Mode1276.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1276.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3829 id={id + '-3829'} depth={depth + 1} onSelect={onSelect} />
        <Component3830 id={id + '-3830'} depth={depth + 1} onSelect={onSelect} />
        <Component3831 id={id + '-3831'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

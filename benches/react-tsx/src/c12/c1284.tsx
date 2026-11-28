import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3853 } from '../c38/c3853';
import { Component3854 } from '../c38/c3854';
import { Component3855 } from '../c38/c3855';

interface Item1284<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1284 { Compact, Expanded, Hidden }

export interface Component1284Props extends BaseProps {
  label?: string;
  initialMode?: Mode1284;
  children?: ReactNode;
}

function computeItems1284(seed: number, size: number): Item1284[] {
  const items: Item1284[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 554) % 997 });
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

export function Component1284({ id, depth, className, onSelect, label = 'Component 1284', initialMode = Mode1284.Compact }: Component1284Props) {
  const [mode, setMode] = useState<Mode1284>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1284(554, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1284.Compact ? Mode1284.Expanded : Mode1284.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1284.Hidden) return null;

  return (
    <section className={classNames('component-1284', className, mode === Mode1284.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1284.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3853 id={id + '-3853'} depth={depth + 1} onSelect={onSelect} />
        <Component3854 id={id + '-3854'} depth={depth + 1} onSelect={onSelect} />
        <Component3855 id={id + '-3855'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

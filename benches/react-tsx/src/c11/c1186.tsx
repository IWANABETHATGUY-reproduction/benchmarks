import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3559 } from '../c35/c3559';
import { Component3560 } from '../c35/c3560';
import { Component3561 } from '../c35/c3561';

interface Item1186<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1186 { Compact, Expanded, Hidden }

export interface Component1186Props extends BaseProps {
  label?: string;
  initialMode?: Mode1186;
  children?: ReactNode;
}

function computeItems1186(seed: number, size: number): Item1186[] {
  const items: Item1186[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 81) % 997 });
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

export function Component1186({ id, depth, className, onSelect, label = 'Component 1186', initialMode = Mode1186.Compact }: Component1186Props) {
  const [mode, setMode] = useState<Mode1186>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1186(81, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1186.Compact ? Mode1186.Expanded : Mode1186.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1186.Hidden) return null;

  return (
    <section className={classNames('component-1186', className, mode === Mode1186.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1186.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3559 id={id + '-3559'} depth={depth + 1} onSelect={onSelect} />
        <Component3560 id={id + '-3560'} depth={depth + 1} onSelect={onSelect} />
        <Component3561 id={id + '-3561'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

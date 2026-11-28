import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3295 } from '../c32/c3295';
import { Component3296 } from '../c32/c3296';
import { Component3297 } from '../c32/c3297';

interface Item1098<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1098 { Compact, Expanded, Hidden }

export interface Component1098Props extends BaseProps {
  label?: string;
  initialMode?: Mode1098;
  children?: ReactNode;
}

function computeItems1098(seed: number, size: number): Item1098[] {
  const items: Item1098[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 941) % 997 });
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

export function Component1098({ id, depth, className, onSelect, label = 'Component 1098', initialMode = Mode1098.Compact }: Component1098Props) {
  const [mode, setMode] = useState<Mode1098>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1098(941, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1098.Compact ? Mode1098.Expanded : Mode1098.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1098.Hidden) return null;

  return (
    <section className={classNames('component-1098', className, mode === Mode1098.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1098.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3295 id={id + '-3295'} depth={depth + 1} onSelect={onSelect} />
        <Component3296 id={id + '-3296'} depth={depth + 1} onSelect={onSelect} />
        <Component3297 id={id + '-3297'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3511 } from '../c35/c3511';
import { Component3512 } from '../c35/c3512';
import { Component3513 } from '../c35/c3513';

interface Item1170<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1170 { Compact, Expanded, Hidden }

export interface Component1170Props extends BaseProps {
  label?: string;
  initialMode?: Mode1170;
  children?: ReactNode;
}

function computeItems1170(seed: number, size: number): Item1170[] {
  const items: Item1170[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 459) % 997 });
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

export function Component1170({ id, depth, className, onSelect, label = 'Component 1170', initialMode = Mode1170.Compact }: Component1170Props) {
  const [mode, setMode] = useState<Mode1170>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1170(459, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1170.Compact ? Mode1170.Expanded : Mode1170.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1170.Hidden) return null;

  return (
    <section className={classNames('component-1170', className, mode === Mode1170.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1170.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3511 id={id + '-3511'} depth={depth + 1} onSelect={onSelect} />
        <Component3512 id={id + '-3512'} depth={depth + 1} onSelect={onSelect} />
        <Component3513 id={id + '-3513'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

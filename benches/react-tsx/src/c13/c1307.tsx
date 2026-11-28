import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3922 } from '../c39/c3922';
import { Component3923 } from '../c39/c3923';
import { Component3924 } from '../c39/c3924';

interface Item1307<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1307 { Compact, Expanded, Hidden }

export interface Component1307Props extends BaseProps {
  label?: string;
  initialMode?: Mode1307;
  children?: ReactNode;
}

function computeItems1307(seed: number, size: number): Item1307[] {
  const items: Item1307[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 946) % 997 });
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

export function Component1307({ id, depth, className, onSelect, label = 'Component 1307', initialMode = Mode1307.Compact }: Component1307Props) {
  const [mode, setMode] = useState<Mode1307>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1307(946, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1307.Compact ? Mode1307.Expanded : Mode1307.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1307.Hidden) return null;

  return (
    <section className={classNames('component-1307', className, mode === Mode1307.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1307.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3922 id={id + '-3922'} depth={depth + 1} onSelect={onSelect} />
        <Component3923 id={id + '-3923'} depth={depth + 1} onSelect={onSelect} />
        <Component3924 id={id + '-3924'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3628 } from '../c36/c3628';
import { Component3629 } from '../c36/c3629';
import { Component3630 } from '../c36/c3630';

interface Item1209<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1209 { Compact, Expanded, Hidden }

export interface Component1209Props extends BaseProps {
  label?: string;
  initialMode?: Mode1209;
  children?: ReactNode;
}

function computeItems1209(seed: number, size: number): Item1209[] {
  const items: Item1209[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 436) % 997 });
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

export function Component1209({ id, depth, className, onSelect, label = 'Component 1209', initialMode = Mode1209.Compact }: Component1209Props) {
  const [mode, setMode] = useState<Mode1209>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1209(436, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1209.Compact ? Mode1209.Expanded : Mode1209.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1209.Hidden) return null;

  return (
    <section className={classNames('component-1209', className, mode === Mode1209.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1209.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3628 id={id + '-3628'} depth={depth + 1} onSelect={onSelect} />
        <Component3629 id={id + '-3629'} depth={depth + 1} onSelect={onSelect} />
        <Component3630 id={id + '-3630'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

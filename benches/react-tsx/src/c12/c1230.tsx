import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3691 } from '../c36/c3691';
import { Component3692 } from '../c36/c3692';
import { Component3693 } from '../c36/c3693';

interface Item1230<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1230 { Compact, Expanded, Hidden }

export interface Component1230Props extends BaseProps {
  label?: string;
  initialMode?: Mode1230;
  children?: ReactNode;
}

function computeItems1230(seed: number, size: number): Item1230[] {
  const items: Item1230[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 998) % 997 });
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

export function Component1230({ id, depth, className, onSelect, label = 'Component 1230', initialMode = Mode1230.Compact }: Component1230Props) {
  const [mode, setMode] = useState<Mode1230>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1230(998, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1230.Compact ? Mode1230.Expanded : Mode1230.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1230.Hidden) return null;

  return (
    <section className={classNames('component-1230', className, mode === Mode1230.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1230.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3691 id={id + '-3691'} depth={depth + 1} onSelect={onSelect} />
        <Component3692 id={id + '-3692'} depth={depth + 1} onSelect={onSelect} />
        <Component3693 id={id + '-3693'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3397 } from '../c33/c3397';
import { Component3398 } from '../c33/c3398';
import { Component3399 } from '../c33/c3399';

interface Item1132<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1132 { Compact, Expanded, Hidden }

export interface Component1132Props extends BaseProps {
  label?: string;
  initialMode?: Mode1132;
  children?: ReactNode;
}

function computeItems1132(seed: number, size: number): Item1132[] {
  const items: Item1132[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 309) % 997 });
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

export function Component1132({ id, depth, className, onSelect, label = 'Component 1132', initialMode = Mode1132.Compact }: Component1132Props) {
  const [mode, setMode] = useState<Mode1132>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1132(309, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1132.Compact ? Mode1132.Expanded : Mode1132.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1132.Hidden) return null;

  return (
    <section className={classNames('component-1132', className, mode === Mode1132.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1132.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3397 id={id + '-3397'} depth={depth + 1} onSelect={onSelect} />
        <Component3398 id={id + '-3398'} depth={depth + 1} onSelect={onSelect} />
        <Component3399 id={id + '-3399'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

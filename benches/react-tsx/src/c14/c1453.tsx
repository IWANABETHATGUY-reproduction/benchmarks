import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4360 } from '../c43/c4360';
import { Component4361 } from '../c43/c4361';
import { Component4362 } from '../c43/c4362';

interface Item1453<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1453 { Compact, Expanded, Hidden }

export interface Component1453Props extends BaseProps {
  label?: string;
  initialMode?: Mode1453;
  children?: ReactNode;
}

function computeItems1453(seed: number, size: number): Item1453[] {
  const items: Item1453[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 879) % 997 });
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

export function Component1453({ id, depth, className, onSelect, label = 'Component 1453', initialMode = Mode1453.Compact }: Component1453Props) {
  const [mode, setMode] = useState<Mode1453>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1453(879, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1453.Compact ? Mode1453.Expanded : Mode1453.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1453.Hidden) return null;

  return (
    <section className={classNames('component-1453', className, mode === Mode1453.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1453.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4360 id={id + '-4360'} depth={depth + 1} onSelect={onSelect} />
        <Component4361 id={id + '-4361'} depth={depth + 1} onSelect={onSelect} />
        <Component4362 id={id + '-4362'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

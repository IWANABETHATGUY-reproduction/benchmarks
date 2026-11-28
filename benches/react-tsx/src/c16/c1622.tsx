import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4867 } from '../c48/c4867';
import { Component4868 } from '../c48/c4868';
import { Component4869 } from '../c48/c4869';

interface Item1622<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1622 { Compact, Expanded, Hidden }

export interface Component1622Props extends BaseProps {
  label?: string;
  initialMode?: Mode1622;
  children?: ReactNode;
}

function computeItems1622(seed: number, size: number): Item1622[] {
  const items: Item1622[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 666) % 997 });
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

export function Component1622({ id, depth, className, onSelect, label = 'Component 1622', initialMode = Mode1622.Compact }: Component1622Props) {
  const [mode, setMode] = useState<Mode1622>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1622(666, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1622.Compact ? Mode1622.Expanded : Mode1622.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1622.Hidden) return null;

  return (
    <section className={classNames('component-1622', className, mode === Mode1622.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1622.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4867 id={id + '-4867'} depth={depth + 1} onSelect={onSelect} />
        <Component4868 id={id + '-4868'} depth={depth + 1} onSelect={onSelect} />
        <Component4869 id={id + '-4869'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

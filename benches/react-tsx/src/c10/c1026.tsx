import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3079 } from '../c30/c3079';
import { Component3080 } from '../c30/c3080';
import { Component3081 } from '../c30/c3081';

interface Item1026<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1026 { Compact, Expanded, Hidden }

export interface Component1026Props extends BaseProps {
  label?: string;
  initialMode?: Mode1026;
  children?: ReactNode;
}

function computeItems1026(seed: number, size: number): Item1026[] {
  const items: Item1026[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 353) % 997 });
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

export function Component1026({ id, depth, className, onSelect, label = 'Component 1026', initialMode = Mode1026.Compact }: Component1026Props) {
  const [mode, setMode] = useState<Mode1026>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1026(353, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1026.Compact ? Mode1026.Expanded : Mode1026.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1026.Hidden) return null;

  return (
    <section className={classNames('component-1026', className, mode === Mode1026.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1026.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3079 id={id + '-3079'} depth={depth + 1} onSelect={onSelect} />
        <Component3080 id={id + '-3080'} depth={depth + 1} onSelect={onSelect} />
        <Component3081 id={id + '-3081'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

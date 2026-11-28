import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3049 } from '../c30/c3049';
import { Component3050 } from '../c30/c3050';
import { Component3051 } from '../c30/c3051';

interface Item1016<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1016 { Compact, Expanded, Hidden }

export interface Component1016Props extends BaseProps {
  label?: string;
  initialMode?: Mode1016;
  children?: ReactNode;
}

function computeItems1016(seed: number, size: number): Item1016[] {
  const items: Item1016[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 325) % 997 });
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

export function Component1016({ id, depth, className, onSelect, label = 'Component 1016', initialMode = Mode1016.Compact }: Component1016Props) {
  const [mode, setMode] = useState<Mode1016>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1016(325, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1016.Compact ? Mode1016.Expanded : Mode1016.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1016.Hidden) return null;

  return (
    <section className={classNames('component-1016', className, mode === Mode1016.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1016.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3049 id={id + '-3049'} depth={depth + 1} onSelect={onSelect} />
        <Component3050 id={id + '-3050'} depth={depth + 1} onSelect={onSelect} />
        <Component3051 id={id + '-3051'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

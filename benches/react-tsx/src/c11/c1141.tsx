import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3424 } from '../c34/c3424';
import { Component3425 } from '../c34/c3425';
import { Component3426 } from '../c34/c3426';

interface Item1141<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1141 { Compact, Expanded, Hidden }

export interface Component1141Props extends BaseProps {
  label?: string;
  initialMode?: Mode1141;
  children?: ReactNode;
}

function computeItems1141(seed: number, size: number): Item1141[] {
  const items: Item1141[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 35) % 997 });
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

export function Component1141({ id, depth, className, onSelect, label = 'Component 1141', initialMode = Mode1141.Compact }: Component1141Props) {
  const [mode, setMode] = useState<Mode1141>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1141(35, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1141.Compact ? Mode1141.Expanded : Mode1141.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1141.Hidden) return null;

  return (
    <section className={classNames('component-1141', className, mode === Mode1141.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1141.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3424 id={id + '-3424'} depth={depth + 1} onSelect={onSelect} />
        <Component3425 id={id + '-3425'} depth={depth + 1} onSelect={onSelect} />
        <Component3426 id={id + '-3426'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

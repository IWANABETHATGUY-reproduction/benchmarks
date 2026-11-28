import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3976 } from '../c39/c3976';
import { Component3977 } from '../c39/c3977';
import { Component3978 } from '../c39/c3978';

interface Item1325<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1325 { Compact, Expanded, Hidden }

export interface Component1325Props extends BaseProps {
  label?: string;
  initialMode?: Mode1325;
  children?: ReactNode;
}

function computeItems1325(seed: number, size: number): Item1325[] {
  const items: Item1325[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component1325({ id, depth, className, onSelect, label = 'Component 1325', initialMode = Mode1325.Compact }: Component1325Props) {
  const [mode, setMode] = useState<Mode1325>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1325(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1325.Compact ? Mode1325.Expanded : Mode1325.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1325.Hidden) return null;

  return (
    <section className={classNames('component-1325', className, mode === Mode1325.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1325.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3976 id={id + '-3976'} depth={depth + 1} onSelect={onSelect} />
        <Component3977 id={id + '-3977'} depth={depth + 1} onSelect={onSelect} />
        <Component3978 id={id + '-3978'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3991 } from '../c39/c3991';
import { Component3992 } from '../c39/c3992';
import { Component3993 } from '../c39/c3993';

interface Item1330<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1330 { Compact, Expanded, Hidden }

export interface Component1330Props extends BaseProps {
  label?: string;
  initialMode?: Mode1330;
  children?: ReactNode;
}

function computeItems1330(seed: number, size: number): Item1330[] {
  const items: Item1330[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 984) % 997 });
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

export function Component1330({ id, depth, className, onSelect, label = 'Component 1330', initialMode = Mode1330.Compact }: Component1330Props) {
  const [mode, setMode] = useState<Mode1330>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1330(984, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1330.Compact ? Mode1330.Expanded : Mode1330.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1330.Hidden) return null;

  return (
    <section className={classNames('component-1330', className, mode === Mode1330.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1330.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3991 id={id + '-3991'} depth={depth + 1} onSelect={onSelect} />
        <Component3992 id={id + '-3992'} depth={depth + 1} onSelect={onSelect} />
        <Component3993 id={id + '-3993'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

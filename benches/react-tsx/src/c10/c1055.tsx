import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3166 } from '../c31/c3166';
import { Component3167 } from '../c31/c3167';
import { Component3168 } from '../c31/c3168';

interface Item1055<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1055 { Compact, Expanded, Hidden }

export interface Component1055Props extends BaseProps {
  label?: string;
  initialMode?: Mode1055;
  children?: ReactNode;
}

function computeItems1055(seed: number, size: number): Item1055[] {
  const items: Item1055[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 704) % 997 });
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

export function Component1055({ id, depth, className, onSelect, label = 'Component 1055', initialMode = Mode1055.Compact }: Component1055Props) {
  const [mode, setMode] = useState<Mode1055>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1055(704, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1055.Compact ? Mode1055.Expanded : Mode1055.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1055.Hidden) return null;

  return (
    <section className={classNames('component-1055', className, mode === Mode1055.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1055.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3166 id={id + '-3166'} depth={depth + 1} onSelect={onSelect} />
        <Component3167 id={id + '-3167'} depth={depth + 1} onSelect={onSelect} />
        <Component3168 id={id + '-3168'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3235 } from '../c32/c3235';
import { Component3236 } from '../c32/c3236';
import { Component3237 } from '../c32/c3237';

interface Item1078<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1078 { Compact, Expanded, Hidden }

export interface Component1078Props extends BaseProps {
  label?: string;
  initialMode?: Mode1078;
  children?: ReactNode;
}

function computeItems1078(seed: number, size: number): Item1078[] {
  const items: Item1078[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 397) % 997 });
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

export function Component1078({ id, depth, className, onSelect, label = 'Component 1078', initialMode = Mode1078.Compact }: Component1078Props) {
  const [mode, setMode] = useState<Mode1078>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1078(397, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1078.Compact ? Mode1078.Expanded : Mode1078.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1078.Hidden) return null;

  return (
    <section className={classNames('component-1078', className, mode === Mode1078.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1078.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3235 id={id + '-3235'} depth={depth + 1} onSelect={onSelect} />
        <Component3236 id={id + '-3236'} depth={depth + 1} onSelect={onSelect} />
        <Component3237 id={id + '-3237'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

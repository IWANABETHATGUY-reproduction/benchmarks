import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1978 } from '../c19/c1978';
import { Component1979 } from '../c19/c1979';
import { Component1980 } from '../c19/c1980';

interface Item659<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode659 { Compact, Expanded, Hidden }

export interface Component659Props extends BaseProps {
  label?: string;
  initialMode?: Mode659;
  children?: ReactNode;
}

function computeItems659(seed: number, size: number): Item659[] {
  const items: Item659[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 535) % 997 });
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

export function Component659({ id, depth, className, onSelect, label = 'Component 659', initialMode = Mode659.Compact }: Component659Props) {
  const [mode, setMode] = useState<Mode659>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems659(535, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode659.Compact ? Mode659.Expanded : Mode659.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode659.Hidden) return null;

  return (
    <section className={classNames('component-659', className, mode === Mode659.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode659.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1978 id={id + '-1978'} depth={depth + 1} onSelect={onSelect} />
        <Component1979 id={id + '-1979'} depth={depth + 1} onSelect={onSelect} />
        <Component1980 id={id + '-1980'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

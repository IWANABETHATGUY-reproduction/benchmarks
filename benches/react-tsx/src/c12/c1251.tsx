import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3754 } from '../c37/c3754';
import { Component3755 } from '../c37/c3755';
import { Component3756 } from '../c37/c3756';

interface Item1251<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1251 { Compact, Expanded, Hidden }

export interface Component1251Props extends BaseProps {
  label?: string;
  initialMode?: Mode1251;
  children?: ReactNode;
}

function computeItems1251(seed: number, size: number): Item1251[] {
  const items: Item1251[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 448) % 997 });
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

export function Component1251({ id, depth, className, onSelect, label = 'Component 1251', initialMode = Mode1251.Compact }: Component1251Props) {
  const [mode, setMode] = useState<Mode1251>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1251(448, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1251.Compact ? Mode1251.Expanded : Mode1251.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1251.Hidden) return null;

  return (
    <section className={classNames('component-1251', className, mode === Mode1251.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1251.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3754 id={id + '-3754'} depth={depth + 1} onSelect={onSelect} />
        <Component3755 id={id + '-3755'} depth={depth + 1} onSelect={onSelect} />
        <Component3756 id={id + '-3756'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

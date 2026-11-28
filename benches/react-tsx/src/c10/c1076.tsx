import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3229 } from '../c32/c3229';
import { Component3230 } from '../c32/c3230';
import { Component3231 } from '../c32/c3231';

interface Item1076<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1076 { Compact, Expanded, Hidden }

export interface Component1076Props extends BaseProps {
  label?: string;
  initialMode?: Mode1076;
  children?: ReactNode;
}

function computeItems1076(seed: number, size: number): Item1076[] {
  const items: Item1076[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 790) % 997 });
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

export function Component1076({ id, depth, className, onSelect, label = 'Component 1076', initialMode = Mode1076.Compact }: Component1076Props) {
  const [mode, setMode] = useState<Mode1076>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1076(790, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1076.Compact ? Mode1076.Expanded : Mode1076.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1076.Hidden) return null;

  return (
    <section className={classNames('component-1076', className, mode === Mode1076.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1076.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3229 id={id + '-3229'} depth={depth + 1} onSelect={onSelect} />
        <Component3230 id={id + '-3230'} depth={depth + 1} onSelect={onSelect} />
        <Component3231 id={id + '-3231'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

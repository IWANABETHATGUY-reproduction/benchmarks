import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3151 } from '../c31/c3151';
import { Component3152 } from '../c31/c3152';
import { Component3153 } from '../c31/c3153';

interface Item1050<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1050 { Compact, Expanded, Hidden }

export interface Component1050Props extends BaseProps {
  label?: string;
  initialMode?: Mode1050;
  children?: ReactNode;
}

function computeItems1050(seed: number, size: number): Item1050[] {
  const items: Item1050[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 492) % 997 });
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

export function Component1050({ id, depth, className, onSelect, label = 'Component 1050', initialMode = Mode1050.Compact }: Component1050Props) {
  const [mode, setMode] = useState<Mode1050>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1050(492, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1050.Compact ? Mode1050.Expanded : Mode1050.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1050.Hidden) return null;

  return (
    <section className={classNames('component-1050', className, mode === Mode1050.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1050.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3151 id={id + '-3151'} depth={depth + 1} onSelect={onSelect} />
        <Component3152 id={id + '-3152'} depth={depth + 1} onSelect={onSelect} />
        <Component3153 id={id + '-3153'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

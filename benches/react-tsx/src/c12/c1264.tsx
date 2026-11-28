import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3793 } from '../c37/c3793';
import { Component3794 } from '../c37/c3794';
import { Component3795 } from '../c37/c3795';

interface Item1264<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1264 { Compact, Expanded, Hidden }

export interface Component1264Props extends BaseProps {
  label?: string;
  initialMode?: Mode1264;
  children?: ReactNode;
}

function computeItems1264(seed: number, size: number): Item1264[] {
  const items: Item1264[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 154) % 997 });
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

export function Component1264({ id, depth, className, onSelect, label = 'Component 1264', initialMode = Mode1264.Compact }: Component1264Props) {
  const [mode, setMode] = useState<Mode1264>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1264(154, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1264.Compact ? Mode1264.Expanded : Mode1264.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1264.Hidden) return null;

  return (
    <section className={classNames('component-1264', className, mode === Mode1264.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1264.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3793 id={id + '-3793'} depth={depth + 1} onSelect={onSelect} />
        <Component3794 id={id + '-3794'} depth={depth + 1} onSelect={onSelect} />
        <Component3795 id={id + '-3795'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

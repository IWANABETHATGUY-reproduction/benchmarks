import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3814 } from '../c38/c3814';
import { Component3815 } from '../c38/c3815';
import { Component3816 } from '../c38/c3816';

interface Item1271<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1271 { Compact, Expanded, Hidden }

export interface Component1271Props extends BaseProps {
  label?: string;
  initialMode?: Mode1271;
  children?: ReactNode;
}

function computeItems1271(seed: number, size: number): Item1271[] {
  const items: Item1271[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 111) % 997 });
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

export function Component1271({ id, depth, className, onSelect, label = 'Component 1271', initialMode = Mode1271.Compact }: Component1271Props) {
  const [mode, setMode] = useState<Mode1271>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1271(111, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1271.Compact ? Mode1271.Expanded : Mode1271.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1271.Hidden) return null;

  return (
    <section className={classNames('component-1271', className, mode === Mode1271.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1271.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3814 id={id + '-3814'} depth={depth + 1} onSelect={onSelect} />
        <Component3815 id={id + '-3815'} depth={depth + 1} onSelect={onSelect} />
        <Component3816 id={id + '-3816'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

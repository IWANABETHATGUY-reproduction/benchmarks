import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3433 } from '../c34/c3433';
import { Component3434 } from '../c34/c3434';
import { Component3435 } from '../c34/c3435';

interface Item1144<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1144 { Compact, Expanded, Hidden }

export interface Component1144Props extends BaseProps {
  label?: string;
  initialMode?: Mode1144;
  children?: ReactNode;
}

function computeItems1144(seed: number, size: number): Item1144[] {
  const items: Item1144[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 538) % 997 });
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

export function Component1144({ id, depth, className, onSelect, label = 'Component 1144', initialMode = Mode1144.Compact }: Component1144Props) {
  const [mode, setMode] = useState<Mode1144>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1144(538, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1144.Compact ? Mode1144.Expanded : Mode1144.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1144.Hidden) return null;

  return (
    <section className={classNames('component-1144', className, mode === Mode1144.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1144.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3433 id={id + '-3433'} depth={depth + 1} onSelect={onSelect} />
        <Component3434 id={id + '-3434'} depth={depth + 1} onSelect={onSelect} />
        <Component3435 id={id + '-3435'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

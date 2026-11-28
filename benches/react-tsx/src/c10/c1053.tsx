import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3160 } from '../c31/c3160';
import { Component3161 } from '../c31/c3161';
import { Component3162 } from '../c31/c3162';

interface Item1053<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1053 { Compact, Expanded, Hidden }

export interface Component1053Props extends BaseProps {
  label?: string;
  initialMode?: Mode1053;
  children?: ReactNode;
}

function computeItems1053(seed: number, size: number): Item1053[] {
  const items: Item1053[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 730) % 997 });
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

export function Component1053({ id, depth, className, onSelect, label = 'Component 1053', initialMode = Mode1053.Compact }: Component1053Props) {
  const [mode, setMode] = useState<Mode1053>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1053(730, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1053.Compact ? Mode1053.Expanded : Mode1053.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1053.Hidden) return null;

  return (
    <section className={classNames('component-1053', className, mode === Mode1053.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1053.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3160 id={id + '-3160'} depth={depth + 1} onSelect={onSelect} />
        <Component3161 id={id + '-3161'} depth={depth + 1} onSelect={onSelect} />
        <Component3162 id={id + '-3162'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

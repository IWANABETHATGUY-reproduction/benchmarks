import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3625 } from '../c36/c3625';
import { Component3626 } from '../c36/c3626';
import { Component3627 } from '../c36/c3627';

interface Item1208<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1208 { Compact, Expanded, Hidden }

export interface Component1208Props extends BaseProps {
  label?: string;
  initialMode?: Mode1208;
  children?: ReactNode;
}

function computeItems1208(seed: number, size: number): Item1208[] {
  const items: Item1208[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 643) % 997 });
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

export function Component1208({ id, depth, className, onSelect, label = 'Component 1208', initialMode = Mode1208.Compact }: Component1208Props) {
  const [mode, setMode] = useState<Mode1208>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1208(643, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1208.Compact ? Mode1208.Expanded : Mode1208.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1208.Hidden) return null;

  return (
    <section className={classNames('component-1208', className, mode === Mode1208.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1208.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3625 id={id + '-3625'} depth={depth + 1} onSelect={onSelect} />
        <Component3626 id={id + '-3626'} depth={depth + 1} onSelect={onSelect} />
        <Component3627 id={id + '-3627'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

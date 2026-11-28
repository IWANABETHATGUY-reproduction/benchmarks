import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4063 } from '../c40/c4063';
import { Component4064 } from '../c40/c4064';
import { Component4065 } from '../c40/c4065';

interface Item1354<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1354 { Compact, Expanded, Hidden }

export interface Component1354Props extends BaseProps {
  label?: string;
  initialMode?: Mode1354;
  children?: ReactNode;
}

function computeItems1354(seed: number, size: number): Item1354[] {
  const items: Item1354[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 807) % 997 });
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

export function Component1354({ id, depth, className, onSelect, label = 'Component 1354', initialMode = Mode1354.Compact }: Component1354Props) {
  const [mode, setMode] = useState<Mode1354>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1354(807, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1354.Compact ? Mode1354.Expanded : Mode1354.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1354.Hidden) return null;

  return (
    <section className={classNames('component-1354', className, mode === Mode1354.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1354.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4063 id={id + '-4063'} depth={depth + 1} onSelect={onSelect} />
        <Component4064 id={id + '-4064'} depth={depth + 1} onSelect={onSelect} />
        <Component4065 id={id + '-4065'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

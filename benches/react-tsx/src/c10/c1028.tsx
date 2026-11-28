import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3085 } from '../c30/c3085';
import { Component3086 } from '../c30/c3086';
import { Component3087 } from '../c30/c3087';

interface Item1028<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1028 { Compact, Expanded, Hidden }

export interface Component1028Props extends BaseProps {
  label?: string;
  initialMode?: Mode1028;
  children?: ReactNode;
}

function computeItems1028(seed: number, size: number): Item1028[] {
  const items: Item1028[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 144) % 997 });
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

export function Component1028({ id, depth, className, onSelect, label = 'Component 1028', initialMode = Mode1028.Compact }: Component1028Props) {
  const [mode, setMode] = useState<Mode1028>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1028(144, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1028.Compact ? Mode1028.Expanded : Mode1028.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1028.Hidden) return null;

  return (
    <section className={classNames('component-1028', className, mode === Mode1028.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1028.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3085 id={id + '-3085'} depth={depth + 1} onSelect={onSelect} />
        <Component3086 id={id + '-3086'} depth={depth + 1} onSelect={onSelect} />
        <Component3087 id={id + '-3087'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

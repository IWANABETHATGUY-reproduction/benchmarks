import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3205 } from '../c32/c3205';
import { Component3206 } from '../c32/c3206';
import { Component3207 } from '../c32/c3207';

interface Item1068<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1068 { Compact, Expanded, Hidden }

export interface Component1068Props extends BaseProps {
  label?: string;
  initialMode?: Mode1068;
  children?: ReactNode;
}

function computeItems1068(seed: number, size: number): Item1068[] {
  const items: Item1068[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 972) % 997 });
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

export function Component1068({ id, depth, className, onSelect, label = 'Component 1068', initialMode = Mode1068.Compact }: Component1068Props) {
  const [mode, setMode] = useState<Mode1068>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1068(972, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1068.Compact ? Mode1068.Expanded : Mode1068.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1068.Hidden) return null;

  return (
    <section className={classNames('component-1068', className, mode === Mode1068.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1068.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3205 id={id + '-3205'} depth={depth + 1} onSelect={onSelect} />
        <Component3206 id={id + '-3206'} depth={depth + 1} onSelect={onSelect} />
        <Component3207 id={id + '-3207'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

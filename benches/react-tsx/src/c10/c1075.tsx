import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3226 } from '../c32/c3226';
import { Component3227 } from '../c32/c3227';
import { Component3228 } from '../c32/c3228';

interface Item1075<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1075 { Compact, Expanded, Hidden }

export interface Component1075Props extends BaseProps {
  label?: string;
  initialMode?: Mode1075;
  children?: ReactNode;
}

function computeItems1075(seed: number, size: number): Item1075[] {
  const items: Item1075[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 266) % 997 });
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

export function Component1075({ id, depth, className, onSelect, label = 'Component 1075', initialMode = Mode1075.Compact }: Component1075Props) {
  const [mode, setMode] = useState<Mode1075>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1075(266, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1075.Compact ? Mode1075.Expanded : Mode1075.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1075.Hidden) return null;

  return (
    <section className={classNames('component-1075', className, mode === Mode1075.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1075.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3226 id={id + '-3226'} depth={depth + 1} onSelect={onSelect} />
        <Component3227 id={id + '-3227'} depth={depth + 1} onSelect={onSelect} />
        <Component3228 id={id + '-3228'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

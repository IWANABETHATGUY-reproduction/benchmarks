import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3178 } from '../c31/c3178';
import { Component3179 } from '../c31/c3179';
import { Component3180 } from '../c31/c3180';

interface Item1059<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1059 { Compact, Expanded, Hidden }

export interface Component1059Props extends BaseProps {
  label?: string;
  initialMode?: Mode1059;
  children?: ReactNode;
}

function computeItems1059(seed: number, size: number): Item1059[] {
  const items: Item1059[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 414) % 997 });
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

export function Component1059({ id, depth, className, onSelect, label = 'Component 1059', initialMode = Mode1059.Compact }: Component1059Props) {
  const [mode, setMode] = useState<Mode1059>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1059(414, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1059.Compact ? Mode1059.Expanded : Mode1059.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1059.Hidden) return null;

  return (
    <section className={classNames('component-1059', className, mode === Mode1059.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1059.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3178 id={id + '-3178'} depth={depth + 1} onSelect={onSelect} />
        <Component3179 id={id + '-3179'} depth={depth + 1} onSelect={onSelect} />
        <Component3180 id={id + '-3180'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

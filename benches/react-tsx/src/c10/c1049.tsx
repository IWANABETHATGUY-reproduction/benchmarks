import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3148 } from '../c31/c3148';
import { Component3149 } from '../c31/c3149';
import { Component3150 } from '../c31/c3150';

interface Item1049<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1049 { Compact, Expanded, Hidden }

export interface Component1049Props extends BaseProps {
  label?: string;
  initialMode?: Mode1049;
  children?: ReactNode;
}

function computeItems1049(seed: number, size: number): Item1049[] {
  const items: Item1049[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 861) % 997 });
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

export function Component1049({ id, depth, className, onSelect, label = 'Component 1049', initialMode = Mode1049.Compact }: Component1049Props) {
  const [mode, setMode] = useState<Mode1049>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1049(861, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1049.Compact ? Mode1049.Expanded : Mode1049.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1049.Hidden) return null;

  return (
    <section className={classNames('component-1049', className, mode === Mode1049.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1049.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3148 id={id + '-3148'} depth={depth + 1} onSelect={onSelect} />
        <Component3149 id={id + '-3149'} depth={depth + 1} onSelect={onSelect} />
        <Component3150 id={id + '-3150'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

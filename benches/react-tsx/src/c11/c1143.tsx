import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3430 } from '../c34/c3430';
import { Component3431 } from '../c34/c3431';
import { Component3432 } from '../c34/c3432';

interface Item1143<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1143 { Compact, Expanded, Hidden }

export interface Component1143Props extends BaseProps {
  label?: string;
  initialMode?: Mode1143;
  children?: ReactNode;
}

function computeItems1143(seed: number, size: number): Item1143[] {
  const items: Item1143[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 711) % 997 });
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

export function Component1143({ id, depth, className, onSelect, label = 'Component 1143', initialMode = Mode1143.Compact }: Component1143Props) {
  const [mode, setMode] = useState<Mode1143>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1143(711, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1143.Compact ? Mode1143.Expanded : Mode1143.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1143.Hidden) return null;

  return (
    <section className={classNames('component-1143', className, mode === Mode1143.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1143.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3430 id={id + '-3430'} depth={depth + 1} onSelect={onSelect} />
        <Component3431 id={id + '-3431'} depth={depth + 1} onSelect={onSelect} />
        <Component3432 id={id + '-3432'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

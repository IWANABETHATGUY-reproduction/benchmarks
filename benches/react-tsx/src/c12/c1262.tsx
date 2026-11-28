import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3787 } from '../c37/c3787';
import { Component3788 } from '../c37/c3788';
import { Component3789 } from '../c37/c3789';

interface Item1262<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1262 { Compact, Expanded, Hidden }

export interface Component1262Props extends BaseProps {
  label?: string;
  initialMode?: Mode1262;
  children?: ReactNode;
}

function computeItems1262(seed: number, size: number): Item1262[] {
  const items: Item1262[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 660) % 997 });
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

export function Component1262({ id, depth, className, onSelect, label = 'Component 1262', initialMode = Mode1262.Compact }: Component1262Props) {
  const [mode, setMode] = useState<Mode1262>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1262(660, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1262.Compact ? Mode1262.Expanded : Mode1262.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1262.Hidden) return null;

  return (
    <section className={classNames('component-1262', className, mode === Mode1262.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1262.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3787 id={id + '-3787'} depth={depth + 1} onSelect={onSelect} />
        <Component3788 id={id + '-3788'} depth={depth + 1} onSelect={onSelect} />
        <Component3789 id={id + '-3789'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

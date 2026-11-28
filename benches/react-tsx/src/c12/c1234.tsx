import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3703 } from '../c37/c3703';
import { Component3704 } from '../c37/c3704';
import { Component3705 } from '../c37/c3705';

interface Item1234<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1234 { Compact, Expanded, Hidden }

export interface Component1234Props extends BaseProps {
  label?: string;
  initialMode?: Mode1234;
  children?: ReactNode;
}

function computeItems1234(seed: number, size: number): Item1234[] {
  const items: Item1234[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 406) % 997 });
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

export function Component1234({ id, depth, className, onSelect, label = 'Component 1234', initialMode = Mode1234.Compact }: Component1234Props) {
  const [mode, setMode] = useState<Mode1234>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1234(406, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1234.Compact ? Mode1234.Expanded : Mode1234.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1234.Hidden) return null;

  return (
    <section className={classNames('component-1234', className, mode === Mode1234.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1234.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3703 id={id + '-3703'} depth={depth + 1} onSelect={onSelect} />
        <Component3704 id={id + '-3704'} depth={depth + 1} onSelect={onSelect} />
        <Component3705 id={id + '-3705'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

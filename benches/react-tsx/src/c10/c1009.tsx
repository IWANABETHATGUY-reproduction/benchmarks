import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3028 } from '../c30/c3028';
import { Component3029 } from '../c30/c3029';
import { Component3030 } from '../c30/c3030';

interface Item1009<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1009 { Compact, Expanded, Hidden }

export interface Component1009Props extends BaseProps {
  label?: string;
  initialMode?: Mode1009;
  children?: ReactNode;
}

function computeItems1009(seed: number, size: number): Item1009[] {
  const items: Item1009[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 50) % 997 });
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

export function Component1009({ id, depth, className, onSelect, label = 'Component 1009', initialMode = Mode1009.Compact }: Component1009Props) {
  const [mode, setMode] = useState<Mode1009>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1009(50, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1009.Compact ? Mode1009.Expanded : Mode1009.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1009.Hidden) return null;

  return (
    <section className={classNames('component-1009', className, mode === Mode1009.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1009.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3028 id={id + '-3028'} depth={depth + 1} onSelect={onSelect} />
        <Component3029 id={id + '-3029'} depth={depth + 1} onSelect={onSelect} />
        <Component3030 id={id + '-3030'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

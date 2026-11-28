import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3784 } from '../c37/c3784';
import { Component3785 } from '../c37/c3785';
import { Component3786 } from '../c37/c3786';

interface Item1261<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1261 { Compact, Expanded, Hidden }

export interface Component1261Props extends BaseProps {
  label?: string;
  initialMode?: Mode1261;
  children?: ReactNode;
}

function computeItems1261(seed: number, size: number): Item1261[] {
  const items: Item1261[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 487) % 997 });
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

export function Component1261({ id, depth, className, onSelect, label = 'Component 1261', initialMode = Mode1261.Compact }: Component1261Props) {
  const [mode, setMode] = useState<Mode1261>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1261(487, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1261.Compact ? Mode1261.Expanded : Mode1261.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1261.Hidden) return null;

  return (
    <section className={classNames('component-1261', className, mode === Mode1261.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1261.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3784 id={id + '-3784'} depth={depth + 1} onSelect={onSelect} />
        <Component3785 id={id + '-3785'} depth={depth + 1} onSelect={onSelect} />
        <Component3786 id={id + '-3786'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

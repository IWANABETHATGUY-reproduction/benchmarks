import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3631 } from '../c36/c3631';
import { Component3632 } from '../c36/c3632';
import { Component3633 } from '../c36/c3633';

interface Item1210<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1210 { Compact, Expanded, Hidden }

export interface Component1210Props extends BaseProps {
  label?: string;
  initialMode?: Mode1210;
  children?: ReactNode;
}

function computeItems1210(seed: number, size: number): Item1210[] {
  const items: Item1210[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 625) % 997 });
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

export function Component1210({ id, depth, className, onSelect, label = 'Component 1210', initialMode = Mode1210.Compact }: Component1210Props) {
  const [mode, setMode] = useState<Mode1210>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1210(625, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1210.Compact ? Mode1210.Expanded : Mode1210.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1210.Hidden) return null;

  return (
    <section className={classNames('component-1210', className, mode === Mode1210.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1210.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3631 id={id + '-3631'} depth={depth + 1} onSelect={onSelect} />
        <Component3632 id={id + '-3632'} depth={depth + 1} onSelect={onSelect} />
        <Component3633 id={id + '-3633'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

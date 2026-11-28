import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3505 } from '../c35/c3505';
import { Component3506 } from '../c35/c3506';
import { Component3507 } from '../c35/c3507';

interface Item1168<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1168 { Compact, Expanded, Hidden }

export interface Component1168Props extends BaseProps {
  label?: string;
  initialMode?: Mode1168;
  children?: ReactNode;
}

function computeItems1168(seed: number, size: number): Item1168[] {
  const items: Item1168[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 341) % 997 });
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

export function Component1168({ id, depth, className, onSelect, label = 'Component 1168', initialMode = Mode1168.Compact }: Component1168Props) {
  const [mode, setMode] = useState<Mode1168>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1168(341, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1168.Compact ? Mode1168.Expanded : Mode1168.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1168.Hidden) return null;

  return (
    <section className={classNames('component-1168', className, mode === Mode1168.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1168.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3505 id={id + '-3505'} depth={depth + 1} onSelect={onSelect} />
        <Component3506 id={id + '-3506'} depth={depth + 1} onSelect={onSelect} />
        <Component3507 id={id + '-3507'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

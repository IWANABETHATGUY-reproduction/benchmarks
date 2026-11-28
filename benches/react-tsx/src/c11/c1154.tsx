import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3463 } from '../c34/c3463';
import { Component3464 } from '../c34/c3464';
import { Component3465 } from '../c34/c3465';

interface Item1154<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1154 { Compact, Expanded, Hidden }

export interface Component1154Props extends BaseProps {
  label?: string;
  initialMode?: Mode1154;
  children?: ReactNode;
}

function computeItems1154(seed: number, size: number): Item1154[] {
  const items: Item1154[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 638) % 997 });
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

export function Component1154({ id, depth, className, onSelect, label = 'Component 1154', initialMode = Mode1154.Compact }: Component1154Props) {
  const [mode, setMode] = useState<Mode1154>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1154(638, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1154.Compact ? Mode1154.Expanded : Mode1154.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1154.Hidden) return null;

  return (
    <section className={classNames('component-1154', className, mode === Mode1154.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1154.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3463 id={id + '-3463'} depth={depth + 1} onSelect={onSelect} />
        <Component3464 id={id + '-3464'} depth={depth + 1} onSelect={onSelect} />
        <Component3465 id={id + '-3465'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

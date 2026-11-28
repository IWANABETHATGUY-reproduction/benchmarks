import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3583 } from '../c35/c3583';
import { Component3584 } from '../c35/c3584';
import { Component3585 } from '../c35/c3585';

interface Item1194<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1194 { Compact, Expanded, Hidden }

export interface Component1194Props extends BaseProps {
  label?: string;
  initialMode?: Mode1194;
  children?: ReactNode;
}

function computeItems1194(seed: number, size: number): Item1194[] {
  const items: Item1194[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 750) % 997 });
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

export function Component1194({ id, depth, className, onSelect, label = 'Component 1194', initialMode = Mode1194.Compact }: Component1194Props) {
  const [mode, setMode] = useState<Mode1194>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1194(750, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1194.Compact ? Mode1194.Expanded : Mode1194.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1194.Hidden) return null;

  return (
    <section className={classNames('component-1194', className, mode === Mode1194.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1194.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3583 id={id + '-3583'} depth={depth + 1} onSelect={onSelect} />
        <Component3584 id={id + '-3584'} depth={depth + 1} onSelect={onSelect} />
        <Component3585 id={id + '-3585'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

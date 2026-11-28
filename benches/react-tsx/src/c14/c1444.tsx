import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4333 } from '../c43/c4333';
import { Component4334 } from '../c43/c4334';
import { Component4335 } from '../c43/c4335';

interface Item1444<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1444 { Compact, Expanded, Hidden }

export interface Component1444Props extends BaseProps {
  label?: string;
  initialMode?: Mode1444;
  children?: ReactNode;
}

function computeItems1444(seed: number, size: number): Item1444[] {
  const items: Item1444[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 715) % 997 });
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

export function Component1444({ id, depth, className, onSelect, label = 'Component 1444', initialMode = Mode1444.Compact }: Component1444Props) {
  const [mode, setMode] = useState<Mode1444>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1444(715, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1444.Compact ? Mode1444.Expanded : Mode1444.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1444.Hidden) return null;

  return (
    <section className={classNames('component-1444', className, mode === Mode1444.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1444.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4333 id={id + '-4333'} depth={depth + 1} onSelect={onSelect} />
        <Component4334 id={id + '-4334'} depth={depth + 1} onSelect={onSelect} />
        <Component4335 id={id + '-4335'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4276 } from '../c42/c4276';
import { Component4277 } from '../c42/c4277';
import { Component4278 } from '../c42/c4278';

interface Item1425<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1425 { Compact, Expanded, Hidden }

export interface Component1425Props extends BaseProps {
  label?: string;
  initialMode?: Mode1425;
  children?: ReactNode;
}

function computeItems1425(seed: number, size: number): Item1425[] {
  const items: Item1425[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 800) % 997 });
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

export function Component1425({ id, depth, className, onSelect, label = 'Component 1425', initialMode = Mode1425.Compact }: Component1425Props) {
  const [mode, setMode] = useState<Mode1425>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1425(800, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1425.Compact ? Mode1425.Expanded : Mode1425.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1425.Hidden) return null;

  return (
    <section className={classNames('component-1425', className, mode === Mode1425.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1425.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4276 id={id + '-4276'} depth={depth + 1} onSelect={onSelect} />
        <Component4277 id={id + '-4277'} depth={depth + 1} onSelect={onSelect} />
        <Component4278 id={id + '-4278'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4177 } from '../c41/c4177';
import { Component4178 } from '../c41/c4178';
import { Component4179 } from '../c41/c4179';

interface Item1392<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1392 { Compact, Expanded, Hidden }

export interface Component1392Props extends BaseProps {
  label?: string;
  initialMode?: Mode1392;
  children?: ReactNode;
}

function computeItems1392(seed: number, size: number): Item1392[] {
  const items: Item1392[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 999) % 997 });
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

export function Component1392({ id, depth, className, onSelect, label = 'Component 1392', initialMode = Mode1392.Compact }: Component1392Props) {
  const [mode, setMode] = useState<Mode1392>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1392(999, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1392.Compact ? Mode1392.Expanded : Mode1392.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1392.Hidden) return null;

  return (
    <section className={classNames('component-1392', className, mode === Mode1392.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1392.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4177 id={id + '-4177'} depth={depth + 1} onSelect={onSelect} />
        <Component4178 id={id + '-4178'} depth={depth + 1} onSelect={onSelect} />
        <Component4179 id={id + '-4179'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

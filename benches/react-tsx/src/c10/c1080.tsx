import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3241 } from '../c32/c3241';
import { Component3242 } from '../c32/c3242';
import { Component3243 } from '../c32/c3243';

interface Item1080<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1080 { Compact, Expanded, Hidden }

export interface Component1080Props extends BaseProps {
  label?: string;
  initialMode?: Mode1080;
  children?: ReactNode;
}

function computeItems1080(seed: number, size: number): Item1080[] {
  const items: Item1080[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 158) % 997 });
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

export function Component1080({ id, depth, className, onSelect, label = 'Component 1080', initialMode = Mode1080.Compact }: Component1080Props) {
  const [mode, setMode] = useState<Mode1080>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1080(158, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1080.Compact ? Mode1080.Expanded : Mode1080.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1080.Hidden) return null;

  return (
    <section className={classNames('component-1080', className, mode === Mode1080.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1080.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3241 id={id + '-3241'} depth={depth + 1} onSelect={onSelect} />
        <Component3242 id={id + '-3242'} depth={depth + 1} onSelect={onSelect} />
        <Component3243 id={id + '-3243'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

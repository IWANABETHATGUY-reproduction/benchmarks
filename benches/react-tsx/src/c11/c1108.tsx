import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3325 } from '../c33/c3325';
import { Component3326 } from '../c33/c3326';
import { Component3327 } from '../c33/c3327';

interface Item1108<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1108 { Compact, Expanded, Hidden }

export interface Component1108Props extends BaseProps {
  label?: string;
  initialMode?: Mode1108;
  children?: ReactNode;
}

function computeItems1108(seed: number, size: number): Item1108[] {
  const items: Item1108[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 438) % 997 });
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

export function Component1108({ id, depth, className, onSelect, label = 'Component 1108', initialMode = Mode1108.Compact }: Component1108Props) {
  const [mode, setMode] = useState<Mode1108>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1108(438, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1108.Compact ? Mode1108.Expanded : Mode1108.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1108.Hidden) return null;

  return (
    <section className={classNames('component-1108', className, mode === Mode1108.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1108.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3325 id={id + '-3325'} depth={depth + 1} onSelect={onSelect} />
        <Component3326 id={id + '-3326'} depth={depth + 1} onSelect={onSelect} />
        <Component3327 id={id + '-3327'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

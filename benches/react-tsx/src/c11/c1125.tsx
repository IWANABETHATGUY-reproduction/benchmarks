import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3376 } from '../c33/c3376';
import { Component3377 } from '../c33/c3377';
import { Component3378 } from '../c33/c3378';

interface Item1125<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1125 { Compact, Expanded, Hidden }

export interface Component1125Props extends BaseProps {
  label?: string;
  initialMode?: Mode1125;
  children?: ReactNode;
}

function computeItems1125(seed: number, size: number): Item1125[] {
  const items: Item1125[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 760) % 997 });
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

export function Component1125({ id, depth, className, onSelect, label = 'Component 1125', initialMode = Mode1125.Compact }: Component1125Props) {
  const [mode, setMode] = useState<Mode1125>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1125(760, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1125.Compact ? Mode1125.Expanded : Mode1125.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1125.Hidden) return null;

  return (
    <section className={classNames('component-1125', className, mode === Mode1125.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1125.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3376 id={id + '-3376'} depth={depth + 1} onSelect={onSelect} />
        <Component3377 id={id + '-3377'} depth={depth + 1} onSelect={onSelect} />
        <Component3378 id={id + '-3378'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

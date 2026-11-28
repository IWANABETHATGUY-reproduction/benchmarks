import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4336 } from '../c43/c4336';
import { Component4337 } from '../c43/c4337';
import { Component4338 } from '../c43/c4338';

interface Item1445<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1445 { Compact, Expanded, Hidden }

export interface Component1445Props extends BaseProps {
  label?: string;
  initialMode?: Mode1445;
  children?: ReactNode;
}

function computeItems1445(seed: number, size: number): Item1445[] {
  const items: Item1445[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 498) % 997 });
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

export function Component1445({ id, depth, className, onSelect, label = 'Component 1445', initialMode = Mode1445.Compact }: Component1445Props) {
  const [mode, setMode] = useState<Mode1445>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1445(498, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1445.Compact ? Mode1445.Expanded : Mode1445.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1445.Hidden) return null;

  return (
    <section className={classNames('component-1445', className, mode === Mode1445.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1445.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4336 id={id + '-4336'} depth={depth + 1} onSelect={onSelect} />
        <Component4337 id={id + '-4337'} depth={depth + 1} onSelect={onSelect} />
        <Component4338 id={id + '-4338'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

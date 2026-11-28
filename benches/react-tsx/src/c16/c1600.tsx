import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4801 } from '../c48/c4801';
import { Component4802 } from '../c48/c4802';
import { Component4803 } from '../c48/c4803';

interface Item1600<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1600 { Compact, Expanded, Hidden }

export interface Component1600Props extends BaseProps {
  label?: string;
  initialMode?: Mode1600;
  children?: ReactNode;
}

function computeItems1600(seed: number, size: number): Item1600[] {
  const items: Item1600[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 631) % 997 });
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

export function Component1600({ id, depth, className, onSelect, label = 'Component 1600', initialMode = Mode1600.Compact }: Component1600Props) {
  const [mode, setMode] = useState<Mode1600>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1600(631, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1600.Compact ? Mode1600.Expanded : Mode1600.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1600.Hidden) return null;

  return (
    <section className={classNames('component-1600', className, mode === Mode1600.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1600.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4801 id={id + '-4801'} depth={depth + 1} onSelect={onSelect} />
        <Component4802 id={id + '-4802'} depth={depth + 1} onSelect={onSelect} />
        <Component4803 id={id + '-4803'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

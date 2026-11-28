import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component793 } from '../c7/c793';
import { Component794 } from '../c7/c794';
import { Component795 } from '../c7/c795';

interface Item264<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode264 { Compact, Expanded, Hidden }

export interface Component264Props extends BaseProps {
  label?: string;
  initialMode?: Mode264;
  children?: ReactNode;
}

function computeItems264(seed: number, size: number): Item264[] {
  const items: Item264[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 468) % 997 });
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

export function Component264({ id, depth, className, onSelect, label = 'Component 264', initialMode = Mode264.Compact }: Component264Props) {
  const [mode, setMode] = useState<Mode264>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems264(468, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode264.Compact ? Mode264.Expanded : Mode264.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode264.Hidden) return null;

  return (
    <section className={classNames('component-264', className, mode === Mode264.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode264.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component793 id={id + '-793'} depth={depth + 1} onSelect={onSelect} />
        <Component794 id={id + '-794'} depth={depth + 1} onSelect={onSelect} />
        <Component795 id={id + '-795'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

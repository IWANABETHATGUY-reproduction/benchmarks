import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1801 } from '../c18/c1801';
import { Component1802 } from '../c18/c1802';
import { Component1803 } from '../c18/c1803';

interface Item600<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode600 { Compact, Expanded, Hidden }

export interface Component600Props extends BaseProps {
  label?: string;
  initialMode?: Mode600;
  children?: ReactNode;
}

function computeItems600(seed: number, size: number): Item600[] {
  const items: Item600[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 153) % 997 });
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

export function Component600({ id, depth, className, onSelect, label = 'Component 600', initialMode = Mode600.Compact }: Component600Props) {
  const [mode, setMode] = useState<Mode600>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems600(153, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode600.Compact ? Mode600.Expanded : Mode600.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode600.Hidden) return null;

  return (
    <section className={classNames('component-600', className, mode === Mode600.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode600.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1801 id={id + '-1801'} depth={depth + 1} onSelect={onSelect} />
        <Component1802 id={id + '-1802'} depth={depth + 1} onSelect={onSelect} />
        <Component1803 id={id + '-1803'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

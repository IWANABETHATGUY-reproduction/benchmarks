import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4765 } from '../c47/c4765';
import { Component4766 } from '../c47/c4766';
import { Component4767 } from '../c47/c4767';

interface Item1588<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1588 { Compact, Expanded, Hidden }

export interface Component1588Props extends BaseProps {
  label?: string;
  initialMode?: Mode1588;
  children?: ReactNode;
}

function computeItems1588(seed: number, size: number): Item1588[] {
  const items: Item1588[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 405) % 997 });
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

export function Component1588({ id, depth, className, onSelect, label = 'Component 1588', initialMode = Mode1588.Compact }: Component1588Props) {
  const [mode, setMode] = useState<Mode1588>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1588(405, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1588.Compact ? Mode1588.Expanded : Mode1588.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1588.Hidden) return null;

  return (
    <section className={classNames('component-1588', className, mode === Mode1588.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1588.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4765 id={id + '-4765'} depth={depth + 1} onSelect={onSelect} />
        <Component4766 id={id + '-4766'} depth={depth + 1} onSelect={onSelect} />
        <Component4767 id={id + '-4767'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

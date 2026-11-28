import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3478 } from '../c34/c3478';
import { Component3479 } from '../c34/c3479';
import { Component3480 } from '../c34/c3480';

interface Item1159<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1159 { Compact, Expanded, Hidden }

export interface Component1159Props extends BaseProps {
  label?: string;
  initialMode?: Mode1159;
  children?: ReactNode;
}

function computeItems1159(seed: number, size: number): Item1159[] {
  const items: Item1159[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 352) % 997 });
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

export function Component1159({ id, depth, className, onSelect, label = 'Component 1159', initialMode = Mode1159.Compact }: Component1159Props) {
  const [mode, setMode] = useState<Mode1159>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1159(352, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1159.Compact ? Mode1159.Expanded : Mode1159.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1159.Hidden) return null;

  return (
    <section className={classNames('component-1159', className, mode === Mode1159.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1159.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3478 id={id + '-3478'} depth={depth + 1} onSelect={onSelect} />
        <Component3479 id={id + '-3479'} depth={depth + 1} onSelect={onSelect} />
        <Component3480 id={id + '-3480'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

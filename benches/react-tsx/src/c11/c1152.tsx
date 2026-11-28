import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3457 } from '../c34/c3457';
import { Component3458 } from '../c34/c3458';
import { Component3459 } from '../c34/c3459';

interface Item1152<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1152 { Compact, Expanded, Hidden }

export interface Component1152Props extends BaseProps {
  label?: string;
  initialMode?: Mode1152;
  children?: ReactNode;
}

function computeItems1152(seed: number, size: number): Item1152[] {
  const items: Item1152[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 912) % 997 });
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

export function Component1152({ id, depth, className, onSelect, label = 'Component 1152', initialMode = Mode1152.Compact }: Component1152Props) {
  const [mode, setMode] = useState<Mode1152>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1152(912, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1152.Compact ? Mode1152.Expanded : Mode1152.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1152.Hidden) return null;

  return (
    <section className={classNames('component-1152', className, mode === Mode1152.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1152.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3457 id={id + '-3457'} depth={depth + 1} onSelect={onSelect} />
        <Component3458 id={id + '-3458'} depth={depth + 1} onSelect={onSelect} />
        <Component3459 id={id + '-3459'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

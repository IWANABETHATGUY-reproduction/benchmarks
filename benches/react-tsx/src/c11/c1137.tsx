import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3412 } from '../c34/c3412';
import { Component3413 } from '../c34/c3413';
import { Component3414 } from '../c34/c3414';

interface Item1137<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1137 { Compact, Expanded, Hidden }

export interface Component1137Props extends BaseProps {
  label?: string;
  initialMode?: Mode1137;
  children?: ReactNode;
}

function computeItems1137(seed: number, size: number): Item1137[] {
  const items: Item1137[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 495) % 997 });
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

export function Component1137({ id, depth, className, onSelect, label = 'Component 1137', initialMode = Mode1137.Compact }: Component1137Props) {
  const [mode, setMode] = useState<Mode1137>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1137(495, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1137.Compact ? Mode1137.Expanded : Mode1137.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1137.Hidden) return null;

  return (
    <section className={classNames('component-1137', className, mode === Mode1137.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1137.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3412 id={id + '-3412'} depth={depth + 1} onSelect={onSelect} />
        <Component3413 id={id + '-3413'} depth={depth + 1} onSelect={onSelect} />
        <Component3414 id={id + '-3414'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

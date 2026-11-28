import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3661 } from '../c36/c3661';
import { Component3662 } from '../c36/c3662';
import { Component3663 } from '../c36/c3663';

interface Item1220<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1220 { Compact, Expanded, Hidden }

export interface Component1220Props extends BaseProps {
  label?: string;
  initialMode?: Mode1220;
  children?: ReactNode;
}

function computeItems1220(seed: number, size: number): Item1220[] {
  const items: Item1220[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 652) % 997 });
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

export function Component1220({ id, depth, className, onSelect, label = 'Component 1220', initialMode = Mode1220.Compact }: Component1220Props) {
  const [mode, setMode] = useState<Mode1220>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1220(652, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1220.Compact ? Mode1220.Expanded : Mode1220.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1220.Hidden) return null;

  return (
    <section className={classNames('component-1220', className, mode === Mode1220.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1220.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3661 id={id + '-3661'} depth={depth + 1} onSelect={onSelect} />
        <Component3662 id={id + '-3662'} depth={depth + 1} onSelect={onSelect} />
        <Component3663 id={id + '-3663'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

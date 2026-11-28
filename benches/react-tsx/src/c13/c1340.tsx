import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4021 } from '../c40/c4021';
import { Component4022 } from '../c40/c4022';
import { Component4023 } from '../c40/c4023';

interface Item1340<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1340 { Compact, Expanded, Hidden }

export interface Component1340Props extends BaseProps {
  label?: string;
  initialMode?: Mode1340;
  children?: ReactNode;
}

function computeItems1340(seed: number, size: number): Item1340[] {
  const items: Item1340[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 695) % 997 });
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

export function Component1340({ id, depth, className, onSelect, label = 'Component 1340', initialMode = Mode1340.Compact }: Component1340Props) {
  const [mode, setMode] = useState<Mode1340>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1340(695, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1340.Compact ? Mode1340.Expanded : Mode1340.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1340.Hidden) return null;

  return (
    <section className={classNames('component-1340', className, mode === Mode1340.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1340.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4021 id={id + '-4021'} depth={depth + 1} onSelect={onSelect} />
        <Component4022 id={id + '-4022'} depth={depth + 1} onSelect={onSelect} />
        <Component4023 id={id + '-4023'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4081 } from '../c40/c4081';
import { Component4082 } from '../c40/c4082';
import { Component4083 } from '../c40/c4083';

interface Item1360<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1360 { Compact, Expanded, Hidden }

export interface Component1360Props extends BaseProps {
  label?: string;
  initialMode?: Mode1360;
  children?: ReactNode;
}

function computeItems1360(seed: number, size: number): Item1360[] {
  const items: Item1360[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 94) % 997 });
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

export function Component1360({ id, depth, className, onSelect, label = 'Component 1360', initialMode = Mode1360.Compact }: Component1360Props) {
  const [mode, setMode] = useState<Mode1360>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1360(94, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1360.Compact ? Mode1360.Expanded : Mode1360.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1360.Hidden) return null;

  return (
    <section className={classNames('component-1360', className, mode === Mode1360.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1360.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4081 id={id + '-4081'} depth={depth + 1} onSelect={onSelect} />
        <Component4082 id={id + '-4082'} depth={depth + 1} onSelect={onSelect} />
        <Component4083 id={id + '-4083'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3541 } from '../c35/c3541';
import { Component3542 } from '../c35/c3542';
import { Component3543 } from '../c35/c3543';

interface Item1180<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1180 { Compact, Expanded, Hidden }

export interface Component1180Props extends BaseProps {
  label?: string;
  initialMode?: Mode1180;
  children?: ReactNode;
}

function computeItems1180(seed: number, size: number): Item1180[] {
  const items: Item1180[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 118) % 997 });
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

export function Component1180({ id, depth, className, onSelect, label = 'Component 1180', initialMode = Mode1180.Compact }: Component1180Props) {
  const [mode, setMode] = useState<Mode1180>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1180(118, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1180.Compact ? Mode1180.Expanded : Mode1180.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1180.Hidden) return null;

  return (
    <section className={classNames('component-1180', className, mode === Mode1180.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1180.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3541 id={id + '-3541'} depth={depth + 1} onSelect={onSelect} />
        <Component3542 id={id + '-3542'} depth={depth + 1} onSelect={onSelect} />
        <Component3543 id={id + '-3543'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

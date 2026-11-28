import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4258 } from '../c42/c4258';
import { Component4259 } from '../c42/c4259';
import { Component4260 } from '../c42/c4260';

interface Item1419<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1419 { Compact, Expanded, Hidden }

export interface Component1419Props extends BaseProps {
  label?: string;
  initialMode?: Mode1419;
  children?: ReactNode;
}

function computeItems1419(seed: number, size: number): Item1419[] {
  const items: Item1419[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 915) % 997 });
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

export function Component1419({ id, depth, className, onSelect, label = 'Component 1419', initialMode = Mode1419.Compact }: Component1419Props) {
  const [mode, setMode] = useState<Mode1419>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1419(915, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1419.Compact ? Mode1419.Expanded : Mode1419.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1419.Hidden) return null;

  return (
    <section className={classNames('component-1419', className, mode === Mode1419.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1419.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4258 id={id + '-4258'} depth={depth + 1} onSelect={onSelect} />
        <Component4259 id={id + '-4259'} depth={depth + 1} onSelect={onSelect} />
        <Component4260 id={id + '-4260'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

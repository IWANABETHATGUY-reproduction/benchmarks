import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1393 } from '../c13/c1393';
import { Component1394 } from '../c13/c1394';
import { Component1395 } from '../c13/c1395';

interface Item464<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode464 { Compact, Expanded, Hidden }

export interface Component464Props extends BaseProps {
  label?: string;
  initialMode?: Mode464;
  children?: ReactNode;
}

function computeItems464(seed: number, size: number): Item464[] {
  const items: Item464[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 388) % 997 });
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

export function Component464({ id, depth, className, onSelect, label = 'Component 464', initialMode = Mode464.Compact }: Component464Props) {
  const [mode, setMode] = useState<Mode464>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems464(388, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode464.Compact ? Mode464.Expanded : Mode464.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode464.Hidden) return null;

  return (
    <section className={classNames('component-464', className, mode === Mode464.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode464.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1393 id={id + '-1393'} depth={depth + 1} onSelect={onSelect} />
        <Component1394 id={id + '-1394'} depth={depth + 1} onSelect={onSelect} />
        <Component1395 id={id + '-1395'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component784 } from '../c7/c784';
import { Component785 } from '../c7/c785';
import { Component786 } from '../c7/c786';

interface Item261<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode261 { Compact, Expanded, Hidden }

export interface Component261Props extends BaseProps {
  label?: string;
  initialMode?: Mode261;
  children?: ReactNode;
}

function computeItems261(seed: number, size: number): Item261[] {
  const items: Item261[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 910) % 997 });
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

export function Component261({ id, depth, className, onSelect, label = 'Component 261', initialMode = Mode261.Compact }: Component261Props) {
  const [mode, setMode] = useState<Mode261>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems261(910, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode261.Compact ? Mode261.Expanded : Mode261.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode261.Hidden) return null;

  return (
    <section className={classNames('component-261', className, mode === Mode261.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode261.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component784 id={id + '-784'} depth={depth + 1} onSelect={onSelect} />
        <Component785 id={id + '-785'} depth={depth + 1} onSelect={onSelect} />
        <Component786 id={id + '-786'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

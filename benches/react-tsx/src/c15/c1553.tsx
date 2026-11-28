import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4660 } from '../c46/c4660';
import { Component4661 } from '../c46/c4661';
import { Component4662 } from '../c46/c4662';

interface Item1553<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1553 { Compact, Expanded, Hidden }

export interface Component1553Props extends BaseProps {
  label?: string;
  initialMode?: Mode1553;
  children?: ReactNode;
}

function computeItems1553(seed: number, size: number): Item1553[] {
  const items: Item1553[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 863) % 997 });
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

export function Component1553({ id, depth, className, onSelect, label = 'Component 1553', initialMode = Mode1553.Compact }: Component1553Props) {
  const [mode, setMode] = useState<Mode1553>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1553(863, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1553.Compact ? Mode1553.Expanded : Mode1553.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1553.Hidden) return null;

  return (
    <section className={classNames('component-1553', className, mode === Mode1553.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1553.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4660 id={id + '-4660'} depth={depth + 1} onSelect={onSelect} />
        <Component4661 id={id + '-4661'} depth={depth + 1} onSelect={onSelect} />
        <Component4662 id={id + '-4662'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

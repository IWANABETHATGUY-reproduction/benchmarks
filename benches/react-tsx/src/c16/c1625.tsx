import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4876 } from '../c48/c4876';
import { Component4877 } from '../c48/c4877';
import { Component4878 } from '../c48/c4878';

interface Item1625<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1625 { Compact, Expanded, Hidden }

export interface Component1625Props extends BaseProps {
  label?: string;
  initialMode?: Mode1625;
  children?: ReactNode;
}

function computeItems1625(seed: number, size: number): Item1625[] {
  const items: Item1625[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 107) % 997 });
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

export function Component1625({ id, depth, className, onSelect, label = 'Component 1625', initialMode = Mode1625.Compact }: Component1625Props) {
  const [mode, setMode] = useState<Mode1625>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1625(107, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1625.Compact ? Mode1625.Expanded : Mode1625.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1625.Hidden) return null;

  return (
    <section className={classNames('component-1625', className, mode === Mode1625.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1625.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4876 id={id + '-4876'} depth={depth + 1} onSelect={onSelect} />
        <Component4877 id={id + '-4877'} depth={depth + 1} onSelect={onSelect} />
        <Component4878 id={id + '-4878'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2386 } from '../c23/c2386';
import { Component2387 } from '../c23/c2387';
import { Component2388 } from '../c23/c2388';

interface Item795<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode795 { Compact, Expanded, Hidden }

export interface Component795Props extends BaseProps {
  label?: string;
  initialMode?: Mode795;
  children?: ReactNode;
}

function computeItems795(seed: number, size: number): Item795[] {
  const items: Item795[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 770) % 997 });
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

export function Component795({ id, depth, className, onSelect, label = 'Component 795', initialMode = Mode795.Compact }: Component795Props) {
  const [mode, setMode] = useState<Mode795>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems795(770, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode795.Compact ? Mode795.Expanded : Mode795.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode795.Hidden) return null;

  return (
    <section className={classNames('component-795', className, mode === Mode795.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode795.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2386 id={id + '-2386'} depth={depth + 1} onSelect={onSelect} />
        <Component2387 id={id + '-2387'} depth={depth + 1} onSelect={onSelect} />
        <Component2388 id={id + '-2388'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

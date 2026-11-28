import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4714 } from '../c47/c4714';
import { Component4715 } from '../c47/c4715';
import { Component4716 } from '../c47/c4716';

interface Item1571<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1571 { Compact, Expanded, Hidden }

export interface Component1571Props extends BaseProps {
  label?: string;
  initialMode?: Mode1571;
  children?: ReactNode;
}

function computeItems1571(seed: number, size: number): Item1571[] {
  const items: Item1571[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 15) % 997 });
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

export function Component1571({ id, depth, className, onSelect, label = 'Component 1571', initialMode = Mode1571.Compact }: Component1571Props) {
  const [mode, setMode] = useState<Mode1571>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1571(15, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1571.Compact ? Mode1571.Expanded : Mode1571.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1571.Hidden) return null;

  return (
    <section className={classNames('component-1571', className, mode === Mode1571.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1571.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4714 id={id + '-4714'} depth={depth + 1} onSelect={onSelect} />
        <Component4715 id={id + '-4715'} depth={depth + 1} onSelect={onSelect} />
        <Component4716 id={id + '-4716'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

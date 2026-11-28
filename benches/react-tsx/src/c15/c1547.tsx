import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4642 } from '../c46/c4642';
import { Component4643 } from '../c46/c4643';
import { Component4644 } from '../c46/c4644';

interface Item1547<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1547 { Compact, Expanded, Hidden }

export interface Component1547Props extends BaseProps {
  label?: string;
  initialMode?: Mode1547;
  children?: ReactNode;
}

function computeItems1547(seed: number, size: number): Item1547[] {
  const items: Item1547[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 99) % 997 });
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

export function Component1547({ id, depth, className, onSelect, label = 'Component 1547', initialMode = Mode1547.Compact }: Component1547Props) {
  const [mode, setMode] = useState<Mode1547>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1547(99, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1547.Compact ? Mode1547.Expanded : Mode1547.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1547.Hidden) return null;

  return (
    <section className={classNames('component-1547', className, mode === Mode1547.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1547.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4642 id={id + '-4642'} depth={depth + 1} onSelect={onSelect} />
        <Component4643 id={id + '-4643'} depth={depth + 1} onSelect={onSelect} />
        <Component4644 id={id + '-4644'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

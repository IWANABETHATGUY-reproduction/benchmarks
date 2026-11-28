import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4909 } from '../c49/c4909';
import { Component4910 } from '../c49/c4910';
import { Component4911 } from '../c49/c4911';

interface Item1636<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1636 { Compact, Expanded, Hidden }

export interface Component1636Props extends BaseProps {
  label?: string;
  initialMode?: Mode1636;
  children?: ReactNode;
}

function computeItems1636(seed: number, size: number): Item1636[] {
  const items: Item1636[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 96) % 997 });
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

export function Component1636({ id, depth, className, onSelect, label = 'Component 1636', initialMode = Mode1636.Compact }: Component1636Props) {
  const [mode, setMode] = useState<Mode1636>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1636(96, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1636.Compact ? Mode1636.Expanded : Mode1636.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1636.Hidden) return null;

  return (
    <section className={classNames('component-1636', className, mode === Mode1636.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1636.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4909 id={id + '-4909'} depth={depth + 1} onSelect={onSelect} />
        <Component4910 id={id + '-4910'} depth={depth + 1} onSelect={onSelect} />
        <Component4911 id={id + '-4911'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

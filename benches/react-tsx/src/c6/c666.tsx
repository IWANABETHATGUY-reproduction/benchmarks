import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1999 } from '../c19/c1999';
import { Component2000 } from '../c20/c2000';
import { Component2001 } from '../c20/c2001';

interface Item666<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode666 { Compact, Expanded, Hidden }

export interface Component666Props extends BaseProps {
  label?: string;
  initialMode?: Mode666;
  children?: ReactNode;
}

function computeItems666(seed: number, size: number): Item666[] {
  const items: Item666[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 899) % 997 });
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

export function Component666({ id, depth, className, onSelect, label = 'Component 666', initialMode = Mode666.Compact }: Component666Props) {
  const [mode, setMode] = useState<Mode666>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems666(899, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode666.Compact ? Mode666.Expanded : Mode666.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode666.Hidden) return null;

  return (
    <section className={classNames('component-666', className, mode === Mode666.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode666.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1999 id={id + '-1999'} depth={depth + 1} onSelect={onSelect} />
        <Component2000 id={id + '-2000'} depth={depth + 1} onSelect={onSelect} />
        <Component2001 id={id + '-2001'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

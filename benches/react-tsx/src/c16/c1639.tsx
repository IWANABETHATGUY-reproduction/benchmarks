import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4918 } from '../c49/c4918';
import { Component4919 } from '../c49/c4919';
import { Component4920 } from '../c49/c4920';

interface Item1639<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1639 { Compact, Expanded, Hidden }

export interface Component1639Props extends BaseProps {
  label?: string;
  initialMode?: Mode1639;
  children?: ReactNode;
}

function computeItems1639(seed: number, size: number): Item1639[] {
  const items: Item1639[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 436) % 997 });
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

export function Component1639({ id, depth, className, onSelect, label = 'Component 1639', initialMode = Mode1639.Compact }: Component1639Props) {
  const [mode, setMode] = useState<Mode1639>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1639(436, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1639.Compact ? Mode1639.Expanded : Mode1639.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1639.Hidden) return null;

  return (
    <section className={classNames('component-1639', className, mode === Mode1639.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1639.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4918 id={id + '-4918'} depth={depth + 1} onSelect={onSelect} />
        <Component4919 id={id + '-4919'} depth={depth + 1} onSelect={onSelect} />
        <Component4920 id={id + '-4920'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

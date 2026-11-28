import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4588 } from '../c45/c4588';
import { Component4589 } from '../c45/c4589';
import { Component4590 } from '../c45/c4590';

interface Item1529<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1529 { Compact, Expanded, Hidden }

export interface Component1529Props extends BaseProps {
  label?: string;
  initialMode?: Mode1529;
  children?: ReactNode;
}

function computeItems1529(seed: number, size: number): Item1529[] {
  const items: Item1529[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 702) % 997 });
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

export function Component1529({ id, depth, className, onSelect, label = 'Component 1529', initialMode = Mode1529.Compact }: Component1529Props) {
  const [mode, setMode] = useState<Mode1529>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1529(702, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1529.Compact ? Mode1529.Expanded : Mode1529.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1529.Hidden) return null;

  return (
    <section className={classNames('component-1529', className, mode === Mode1529.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1529.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4588 id={id + '-4588'} depth={depth + 1} onSelect={onSelect} />
        <Component4589 id={id + '-4589'} depth={depth + 1} onSelect={onSelect} />
        <Component4590 id={id + '-4590'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

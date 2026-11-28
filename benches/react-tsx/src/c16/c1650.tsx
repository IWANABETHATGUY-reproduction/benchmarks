import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4951 } from '../c49/c4951';
import { Component4952 } from '../c49/c4952';
import { Component4953 } from '../c49/c4953';

interface Item1650<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1650 { Compact, Expanded, Hidden }

export interface Component1650Props extends BaseProps {
  label?: string;
  initialMode?: Mode1650;
  children?: ReactNode;
}

function computeItems1650(seed: number, size: number): Item1650[] {
  const items: Item1650[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 631) % 997 });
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

export function Component1650({ id, depth, className, onSelect, label = 'Component 1650', initialMode = Mode1650.Compact }: Component1650Props) {
  const [mode, setMode] = useState<Mode1650>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1650(631, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1650.Compact ? Mode1650.Expanded : Mode1650.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1650.Hidden) return null;

  return (
    <section className={classNames('component-1650', className, mode === Mode1650.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1650.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4951 id={id + '-4951'} depth={depth + 1} onSelect={onSelect} />
        <Component4952 id={id + '-4952'} depth={depth + 1} onSelect={onSelect} />
        <Component4953 id={id + '-4953'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

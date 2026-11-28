import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1771 } from '../c17/c1771';
import { Component1772 } from '../c17/c1772';
import { Component1773 } from '../c17/c1773';

interface Item590<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode590 { Compact, Expanded, Hidden }

export interface Component590Props extends BaseProps {
  label?: string;
  initialMode?: Mode590;
  children?: ReactNode;
}

function computeItems590(seed: number, size: number): Item590[] {
  const items: Item590[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 852) % 997 });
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

export function Component590({ id, depth, className, onSelect, label = 'Component 590', initialMode = Mode590.Compact }: Component590Props) {
  const [mode, setMode] = useState<Mode590>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems590(852, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode590.Compact ? Mode590.Expanded : Mode590.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode590.Hidden) return null;

  return (
    <section className={classNames('component-590', className, mode === Mode590.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode590.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1771 id={id + '-1771'} depth={depth + 1} onSelect={onSelect} />
        <Component1772 id={id + '-1772'} depth={depth + 1} onSelect={onSelect} />
        <Component1773 id={id + '-1773'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

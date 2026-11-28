import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1765 } from '../c17/c1765';
import { Component1766 } from '../c17/c1766';
import { Component1767 } from '../c17/c1767';

interface Item588<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode588 { Compact, Expanded, Hidden }

export interface Component588Props extends BaseProps {
  label?: string;
  initialMode?: Mode588;
  children?: ReactNode;
}

function computeItems588(seed: number, size: number): Item588[] {
  const items: Item588[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 420) % 997 });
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

export function Component588({ id, depth, className, onSelect, label = 'Component 588', initialMode = Mode588.Compact }: Component588Props) {
  const [mode, setMode] = useState<Mode588>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems588(420, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode588.Compact ? Mode588.Expanded : Mode588.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode588.Hidden) return null;

  return (
    <section className={classNames('component-588', className, mode === Mode588.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode588.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1765 id={id + '-1765'} depth={depth + 1} onSelect={onSelect} />
        <Component1766 id={id + '-1766'} depth={depth + 1} onSelect={onSelect} />
        <Component1767 id={id + '-1767'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

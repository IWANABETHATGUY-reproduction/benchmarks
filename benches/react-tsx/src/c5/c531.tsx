import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1594 } from '../c15/c1594';
import { Component1595 } from '../c15/c1595';
import { Component1596 } from '../c15/c1596';

interface Item531<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode531 { Compact, Expanded, Hidden }

export interface Component531Props extends BaseProps {
  label?: string;
  initialMode?: Mode531;
  children?: ReactNode;
}

function computeItems531(seed: number, size: number): Item531[] {
  const items: Item531[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 72) % 997 });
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

export function Component531({ id, depth, className, onSelect, label = 'Component 531', initialMode = Mode531.Compact }: Component531Props) {
  const [mode, setMode] = useState<Mode531>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems531(72, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode531.Compact ? Mode531.Expanded : Mode531.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode531.Hidden) return null;

  return (
    <section className={classNames('component-531', className, mode === Mode531.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode531.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1594 id={id + '-1594'} depth={depth + 1} onSelect={onSelect} />
        <Component1595 id={id + '-1595'} depth={depth + 1} onSelect={onSelect} />
        <Component1596 id={id + '-1596'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

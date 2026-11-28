import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component526 } from '../c5/c526';
import { Component527 } from '../c5/c527';
import { Component528 } from '../c5/c528';

interface Item175<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode175 { Compact, Expanded, Hidden }

export interface Component175Props extends BaseProps {
  label?: string;
  initialMode?: Mode175;
  children?: ReactNode;
}

function computeItems175(seed: number, size: number): Item175[] {
  const items: Item175[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 568) % 997 });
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

export function Component175({ id, depth, className, onSelect, label = 'Component 175', initialMode = Mode175.Compact }: Component175Props) {
  const [mode, setMode] = useState<Mode175>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems175(568, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode175.Compact ? Mode175.Expanded : Mode175.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode175.Hidden) return null;

  return (
    <section className={classNames('component-175', className, mode === Mode175.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode175.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component526 id={id + '-526'} depth={depth + 1} onSelect={onSelect} />
        <Component527 id={id + '-527'} depth={depth + 1} onSelect={onSelect} />
        <Component528 id={id + '-528'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

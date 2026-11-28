import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1198 } from '../c11/c1198';
import { Component1199 } from '../c11/c1199';
import { Component1200 } from '../c12/c1200';

interface Item399<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode399 { Compact, Expanded, Hidden }

export interface Component399Props extends BaseProps {
  label?: string;
  initialMode?: Mode399;
  children?: ReactNode;
}

function computeItems399(seed: number, size: number): Item399[] {
  const items: Item399[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 68) % 997 });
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

export function Component399({ id, depth, className, onSelect, label = 'Component 399', initialMode = Mode399.Compact }: Component399Props) {
  const [mode, setMode] = useState<Mode399>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems399(68, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode399.Compact ? Mode399.Expanded : Mode399.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode399.Hidden) return null;

  return (
    <section className={classNames('component-399', className, mode === Mode399.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode399.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1198 id={id + '-1198'} depth={depth + 1} onSelect={onSelect} />
        <Component1199 id={id + '-1199'} depth={depth + 1} onSelect={onSelect} />
        <Component1200 id={id + '-1200'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

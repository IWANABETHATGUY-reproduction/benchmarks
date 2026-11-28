import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2500 } from '../c25/c2500';
import { Component2501 } from '../c25/c2501';
import { Component2502 } from '../c25/c2502';

interface Item833<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode833 { Compact, Expanded, Hidden }

export interface Component833Props extends BaseProps {
  label?: string;
  initialMode?: Mode833;
  children?: ReactNode;
}

function computeItems833(seed: number, size: number): Item833[] {
  const items: Item833[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 691) % 997 });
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

export function Component833({ id, depth, className, onSelect, label = 'Component 833', initialMode = Mode833.Compact }: Component833Props) {
  const [mode, setMode] = useState<Mode833>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems833(691, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode833.Compact ? Mode833.Expanded : Mode833.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode833.Hidden) return null;

  return (
    <section className={classNames('component-833', className, mode === Mode833.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode833.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2500 id={id + '-2500'} depth={depth + 1} onSelect={onSelect} />
        <Component2501 id={id + '-2501'} depth={depth + 1} onSelect={onSelect} />
        <Component2502 id={id + '-2502'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

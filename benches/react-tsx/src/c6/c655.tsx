import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1966 } from '../c19/c1966';
import { Component1967 } from '../c19/c1967';
import { Component1968 } from '../c19/c1968';

interface Item655<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode655 { Compact, Expanded, Hidden }

export interface Component655Props extends BaseProps {
  label?: string;
  initialMode?: Mode655;
  children?: ReactNode;
}

function computeItems655(seed: number, size: number): Item655[] {
  const items: Item655[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 978) % 997 });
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

export function Component655({ id, depth, className, onSelect, label = 'Component 655', initialMode = Mode655.Compact }: Component655Props) {
  const [mode, setMode] = useState<Mode655>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems655(978, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode655.Compact ? Mode655.Expanded : Mode655.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode655.Hidden) return null;

  return (
    <section className={classNames('component-655', className, mode === Mode655.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode655.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1966 id={id + '-1966'} depth={depth + 1} onSelect={onSelect} />
        <Component1967 id={id + '-1967'} depth={depth + 1} onSelect={onSelect} />
        <Component1968 id={id + '-1968'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

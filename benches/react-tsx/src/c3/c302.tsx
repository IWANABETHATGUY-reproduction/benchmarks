import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component907 } from '../c9/c907';
import { Component908 } from '../c9/c908';
import { Component909 } from '../c9/c909';

interface Item302<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode302 { Compact, Expanded, Hidden }

export interface Component302Props extends BaseProps {
  label?: string;
  initialMode?: Mode302;
  children?: ReactNode;
}

function computeItems302(seed: number, size: number): Item302[] {
  const items: Item302[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 241) % 997 });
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

export function Component302({ id, depth, className, onSelect, label = 'Component 302', initialMode = Mode302.Compact }: Component302Props) {
  const [mode, setMode] = useState<Mode302>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems302(241, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode302.Compact ? Mode302.Expanded : Mode302.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode302.Hidden) return null;

  return (
    <section className={classNames('component-302', className, mode === Mode302.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode302.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component907 id={id + '-907'} depth={depth + 1} onSelect={onSelect} />
        <Component908 id={id + '-908'} depth={depth + 1} onSelect={onSelect} />
        <Component909 id={id + '-909'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

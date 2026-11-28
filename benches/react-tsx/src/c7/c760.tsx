import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2281 } from '../c22/c2281';
import { Component2282 } from '../c22/c2282';
import { Component2283 } from '../c22/c2283';

interface Item760<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode760 { Compact, Expanded, Hidden }

export interface Component760Props extends BaseProps {
  label?: string;
  initialMode?: Mode760;
  children?: ReactNode;
}

function computeItems760(seed: number, size: number): Item760[] {
  const items: Item760[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 666) % 997 });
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

export function Component760({ id, depth, className, onSelect, label = 'Component 760', initialMode = Mode760.Compact }: Component760Props) {
  const [mode, setMode] = useState<Mode760>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems760(666, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode760.Compact ? Mode760.Expanded : Mode760.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode760.Hidden) return null;

  return (
    <section className={classNames('component-760', className, mode === Mode760.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode760.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2281 id={id + '-2281'} depth={depth + 1} onSelect={onSelect} />
        <Component2282 id={id + '-2282'} depth={depth + 1} onSelect={onSelect} />
        <Component2283 id={id + '-2283'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

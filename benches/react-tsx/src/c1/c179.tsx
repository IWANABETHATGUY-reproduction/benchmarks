import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component538 } from '../c5/c538';
import { Component539 } from '../c5/c539';
import { Component540 } from '../c5/c540';

interface Item179<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode179 { Compact, Expanded, Hidden }

export interface Component179Props extends BaseProps {
  label?: string;
  initialMode?: Mode179;
  children?: ReactNode;
}

function computeItems179(seed: number, size: number): Item179[] {
  const items: Item179[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 814) % 997 });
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

export function Component179({ id, depth, className, onSelect, label = 'Component 179', initialMode = Mode179.Compact }: Component179Props) {
  const [mode, setMode] = useState<Mode179>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems179(814, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode179.Compact ? Mode179.Expanded : Mode179.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode179.Hidden) return null;

  return (
    <section className={classNames('component-179', className, mode === Mode179.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode179.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component538 id={id + '-538'} depth={depth + 1} onSelect={onSelect} />
        <Component539 id={id + '-539'} depth={depth + 1} onSelect={onSelect} />
        <Component540 id={id + '-540'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

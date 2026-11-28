import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component73 } from './c73';
import { Component74 } from './c74';
import { Component75 } from './c75';

interface Item24<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode24 { Compact, Expanded, Hidden }

export interface Component24Props extends BaseProps {
  label?: string;
  initialMode?: Mode24;
  children?: ReactNode;
}

function computeItems24(seed: number, size: number): Item24[] {
  const items: Item24[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 590) % 997 });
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

export function Component24({ id, depth, className, onSelect, label = 'Component 24', initialMode = Mode24.Compact }: Component24Props) {
  const [mode, setMode] = useState<Mode24>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems24(590, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode24.Compact ? Mode24.Expanded : Mode24.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode24.Hidden) return null;

  return (
    <section className={classNames('component-24', className, mode === Mode24.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode24.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component73 id={id + '-73'} depth={depth + 1} onSelect={onSelect} />
        <Component74 id={id + '-74'} depth={depth + 1} onSelect={onSelect} />
        <Component75 id={id + '-75'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

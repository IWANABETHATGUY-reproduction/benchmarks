import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component157 } from '../c1/c157';
import { Component158 } from '../c1/c158';
import { Component159 } from '../c1/c159';

interface Item52<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode52 { Compact, Expanded, Hidden }

export interface Component52Props extends BaseProps {
  label?: string;
  initialMode?: Mode52;
  children?: ReactNode;
}

function computeItems52(seed: number, size: number): Item52[] {
  const items: Item52[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 718) % 997 });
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

export function Component52({ id, depth, className, onSelect, label = 'Component 52', initialMode = Mode52.Compact }: Component52Props) {
  const [mode, setMode] = useState<Mode52>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems52(718, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode52.Compact ? Mode52.Expanded : Mode52.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode52.Hidden) return null;

  return (
    <section className={classNames('component-52', className, mode === Mode52.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode52.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component157 id={id + '-157'} depth={depth + 1} onSelect={onSelect} />
        <Component158 id={id + '-158'} depth={depth + 1} onSelect={onSelect} />
        <Component159 id={id + '-159'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

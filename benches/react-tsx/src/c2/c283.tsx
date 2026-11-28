import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component850 } from '../c8/c850';
import { Component851 } from '../c8/c851';
import { Component852 } from '../c8/c852';

interface Item283<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode283 { Compact, Expanded, Hidden }

export interface Component283Props extends BaseProps {
  label?: string;
  initialMode?: Mode283;
  children?: ReactNode;
}

function computeItems283(seed: number, size: number): Item283[] {
  const items: Item283[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 479) % 997 });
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

export function Component283({ id, depth, className, onSelect, label = 'Component 283', initialMode = Mode283.Compact }: Component283Props) {
  const [mode, setMode] = useState<Mode283>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems283(479, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode283.Compact ? Mode283.Expanded : Mode283.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode283.Hidden) return null;

  return (
    <section className={classNames('component-283', className, mode === Mode283.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode283.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component850 id={id + '-850'} depth={depth + 1} onSelect={onSelect} />
        <Component851 id={id + '-851'} depth={depth + 1} onSelect={onSelect} />
        <Component852 id={id + '-852'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

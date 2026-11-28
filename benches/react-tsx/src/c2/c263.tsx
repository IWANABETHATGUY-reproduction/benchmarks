import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component790 } from '../c7/c790';
import { Component791 } from '../c7/c791';
import { Component792 } from '../c7/c792';

interface Item263<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode263 { Compact, Expanded, Hidden }

export interface Component263Props extends BaseProps {
  label?: string;
  initialMode?: Mode263;
  children?: ReactNode;
}

function computeItems263(seed: number, size: number): Item263[] {
  const items: Item263[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 627) % 997 });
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

export function Component263({ id, depth, className, onSelect, label = 'Component 263', initialMode = Mode263.Compact }: Component263Props) {
  const [mode, setMode] = useState<Mode263>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems263(627, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode263.Compact ? Mode263.Expanded : Mode263.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode263.Hidden) return null;

  return (
    <section className={classNames('component-263', className, mode === Mode263.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode263.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component790 id={id + '-790'} depth={depth + 1} onSelect={onSelect} />
        <Component791 id={id + '-791'} depth={depth + 1} onSelect={onSelect} />
        <Component792 id={id + '-792'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

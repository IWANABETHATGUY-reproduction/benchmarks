import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1285 } from '../c12/c1285';
import { Component1286 } from '../c12/c1286';
import { Component1287 } from '../c12/c1287';

interface Item428<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode428 { Compact, Expanded, Hidden }

export interface Component428Props extends BaseProps {
  label?: string;
  initialMode?: Mode428;
  children?: ReactNode;
}

function computeItems428(seed: number, size: number): Item428[] {
  const items: Item428[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 511) % 997 });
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

export function Component428({ id, depth, className, onSelect, label = 'Component 428', initialMode = Mode428.Compact }: Component428Props) {
  const [mode, setMode] = useState<Mode428>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems428(511, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode428.Compact ? Mode428.Expanded : Mode428.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode428.Hidden) return null;

  return (
    <section className={classNames('component-428', className, mode === Mode428.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode428.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1285 id={id + '-1285'} depth={depth + 1} onSelect={onSelect} />
        <Component1286 id={id + '-1286'} depth={depth + 1} onSelect={onSelect} />
        <Component1287 id={id + '-1287'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component268 } from '../c2/c268';
import { Component269 } from '../c2/c269';
import { Component270 } from '../c2/c270';

interface Item89<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode89 { Compact, Expanded, Hidden }

export interface Component89Props extends BaseProps {
  label?: string;
  initialMode?: Mode89;
  children?: ReactNode;
}

function computeItems89(seed: number, size: number): Item89[] {
  const items: Item89[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 893) % 997 });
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

export function Component89({ id, depth, className, onSelect, label = 'Component 89', initialMode = Mode89.Compact }: Component89Props) {
  const [mode, setMode] = useState<Mode89>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems89(893, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode89.Compact ? Mode89.Expanded : Mode89.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode89.Hidden) return null;

  return (
    <section className={classNames('component-89', className, mode === Mode89.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode89.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component268 id={id + '-268'} depth={depth + 1} onSelect={onSelect} />
        <Component269 id={id + '-269'} depth={depth + 1} onSelect={onSelect} />
        <Component270 id={id + '-270'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

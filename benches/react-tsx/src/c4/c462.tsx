import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1387 } from '../c13/c1387';
import { Component1388 } from '../c13/c1388';
import { Component1389 } from '../c13/c1389';

interface Item462<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode462 { Compact, Expanded, Hidden }

export interface Component462Props extends BaseProps {
  label?: string;
  initialMode?: Mode462;
  children?: ReactNode;
}

function computeItems462(seed: number, size: number): Item462[] {
  const items: Item462[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 292) % 997 });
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

export function Component462({ id, depth, className, onSelect, label = 'Component 462', initialMode = Mode462.Compact }: Component462Props) {
  const [mode, setMode] = useState<Mode462>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems462(292, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode462.Compact ? Mode462.Expanded : Mode462.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode462.Hidden) return null;

  return (
    <section className={classNames('component-462', className, mode === Mode462.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode462.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1387 id={id + '-1387'} depth={depth + 1} onSelect={onSelect} />
        <Component1388 id={id + '-1388'} depth={depth + 1} onSelect={onSelect} />
        <Component1389 id={id + '-1389'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

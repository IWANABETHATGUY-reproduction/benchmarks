import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1369 } from '../c13/c1369';
import { Component1370 } from '../c13/c1370';
import { Component1371 } from '../c13/c1371';

interface Item456<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode456 { Compact, Expanded, Hidden }

export interface Component456Props extends BaseProps {
  label?: string;
  initialMode?: Mode456;
  children?: ReactNode;
}

function computeItems456(seed: number, size: number): Item456[] {
  const items: Item456[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 337) % 997 });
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

export function Component456({ id, depth, className, onSelect, label = 'Component 456', initialMode = Mode456.Compact }: Component456Props) {
  const [mode, setMode] = useState<Mode456>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems456(337, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode456.Compact ? Mode456.Expanded : Mode456.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode456.Hidden) return null;

  return (
    <section className={classNames('component-456', className, mode === Mode456.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode456.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1369 id={id + '-1369'} depth={depth + 1} onSelect={onSelect} />
        <Component1370 id={id + '-1370'} depth={depth + 1} onSelect={onSelect} />
        <Component1371 id={id + '-1371'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

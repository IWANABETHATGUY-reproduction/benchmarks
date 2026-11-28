import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component340 } from '../c3/c340';
import { Component341 } from '../c3/c341';
import { Component342 } from '../c3/c342';

interface Item113<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode113 { Compact, Expanded, Hidden }

export interface Component113Props extends BaseProps {
  label?: string;
  initialMode?: Mode113;
  children?: ReactNode;
}

function computeItems113(seed: number, size: number): Item113[] {
  const items: Item113[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 984) % 997 });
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

export function Component113({ id, depth, className, onSelect, label = 'Component 113', initialMode = Mode113.Compact }: Component113Props) {
  const [mode, setMode] = useState<Mode113>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems113(984, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode113.Compact ? Mode113.Expanded : Mode113.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode113.Hidden) return null;

  return (
    <section className={classNames('component-113', className, mode === Mode113.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode113.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component340 id={id + '-340'} depth={depth + 1} onSelect={onSelect} />
        <Component341 id={id + '-341'} depth={depth + 1} onSelect={onSelect} />
        <Component342 id={id + '-342'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

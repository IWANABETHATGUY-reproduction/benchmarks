import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2569 } from '../c25/c2569';
import { Component2570 } from '../c25/c2570';
import { Component2571 } from '../c25/c2571';

interface Item856<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode856 { Compact, Expanded, Hidden }

export interface Component856Props extends BaseProps {
  label?: string;
  initialMode?: Mode856;
  children?: ReactNode;
}

function computeItems856(seed: number, size: number): Item856[] {
  const items: Item856[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 99) % 997 });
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

export function Component856({ id, depth, className, onSelect, label = 'Component 856', initialMode = Mode856.Compact }: Component856Props) {
  const [mode, setMode] = useState<Mode856>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems856(99, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode856.Compact ? Mode856.Expanded : Mode856.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode856.Hidden) return null;

  return (
    <section className={classNames('component-856', className, mode === Mode856.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode856.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2569 id={id + '-2569'} depth={depth + 1} onSelect={onSelect} />
        <Component2570 id={id + '-2570'} depth={depth + 1} onSelect={onSelect} />
        <Component2571 id={id + '-2571'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

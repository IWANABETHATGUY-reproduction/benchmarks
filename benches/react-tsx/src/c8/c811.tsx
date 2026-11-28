import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2434 } from '../c24/c2434';
import { Component2435 } from '../c24/c2435';
import { Component2436 } from '../c24/c2436';

interface Item811<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode811 { Compact, Expanded, Hidden }

export interface Component811Props extends BaseProps {
  label?: string;
  initialMode?: Mode811;
  children?: ReactNode;
}

function computeItems811(seed: number, size: number): Item811[] {
  const items: Item811[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 705) % 997 });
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

export function Component811({ id, depth, className, onSelect, label = 'Component 811', initialMode = Mode811.Compact }: Component811Props) {
  const [mode, setMode] = useState<Mode811>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems811(705, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode811.Compact ? Mode811.Expanded : Mode811.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode811.Hidden) return null;

  return (
    <section className={classNames('component-811', className, mode === Mode811.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode811.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2434 id={id + '-2434'} depth={depth + 1} onSelect={onSelect} />
        <Component2435 id={id + '-2435'} depth={depth + 1} onSelect={onSelect} />
        <Component2436 id={id + '-2436'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

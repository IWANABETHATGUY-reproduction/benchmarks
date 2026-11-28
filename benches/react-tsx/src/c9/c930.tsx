import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2791 } from '../c27/c2791';
import { Component2792 } from '../c27/c2792';
import { Component2793 } from '../c27/c2793';

interface Item930<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode930 { Compact, Expanded, Hidden }

export interface Component930Props extends BaseProps {
  label?: string;
  initialMode?: Mode930;
  children?: ReactNode;
}

function computeItems930(seed: number, size: number): Item930[] {
  const items: Item930[] = [];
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

export function Component930({ id, depth, className, onSelect, label = 'Component 930', initialMode = Mode930.Compact }: Component930Props) {
  const [mode, setMode] = useState<Mode930>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems930(479, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode930.Compact ? Mode930.Expanded : Mode930.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode930.Hidden) return null;

  return (
    <section className={classNames('component-930', className, mode === Mode930.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode930.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2791 id={id + '-2791'} depth={depth + 1} onSelect={onSelect} />
        <Component2792 id={id + '-2792'} depth={depth + 1} onSelect={onSelect} />
        <Component2793 id={id + '-2793'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

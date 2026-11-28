import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component859 } from '../c8/c859';
import { Component860 } from '../c8/c860';
import { Component861 } from '../c8/c861';

interface Item286<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode286 { Compact, Expanded, Hidden }

export interface Component286Props extends BaseProps {
  label?: string;
  initialMode?: Mode286;
  children?: ReactNode;
}

function computeItems286(seed: number, size: number): Item286[] {
  const items: Item286[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 32) % 997 });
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

export function Component286({ id, depth, className, onSelect, label = 'Component 286', initialMode = Mode286.Compact }: Component286Props) {
  const [mode, setMode] = useState<Mode286>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems286(32, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode286.Compact ? Mode286.Expanded : Mode286.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode286.Hidden) return null;

  return (
    <section className={classNames('component-286', className, mode === Mode286.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode286.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component859 id={id + '-859'} depth={depth + 1} onSelect={onSelect} />
        <Component860 id={id + '-860'} depth={depth + 1} onSelect={onSelect} />
        <Component861 id={id + '-861'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

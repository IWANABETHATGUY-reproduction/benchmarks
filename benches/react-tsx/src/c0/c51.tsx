import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component154 } from '../c1/c154';
import { Component155 } from '../c1/c155';
import { Component156 } from '../c1/c156';

interface Item51<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode51 { Compact, Expanded, Hidden }

export interface Component51Props extends BaseProps {
  label?: string;
  initialMode?: Mode51;
  children?: ReactNode;
}

function computeItems51(seed: number, size: number): Item51[] {
  const items: Item51[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 989) % 997 });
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

export function Component51({ id, depth, className, onSelect, label = 'Component 51', initialMode = Mode51.Compact }: Component51Props) {
  const [mode, setMode] = useState<Mode51>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems51(989, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode51.Compact ? Mode51.Expanded : Mode51.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode51.Hidden) return null;

  return (
    <section className={classNames('component-51', className, mode === Mode51.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode51.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component154 id={id + '-154'} depth={depth + 1} onSelect={onSelect} />
        <Component155 id={id + '-155'} depth={depth + 1} onSelect={onSelect} />
        <Component156 id={id + '-156'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

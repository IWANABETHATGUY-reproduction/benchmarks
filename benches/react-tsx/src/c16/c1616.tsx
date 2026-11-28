import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4849 } from '../c48/c4849';
import { Component4850 } from '../c48/c4850';
import { Component4851 } from '../c48/c4851';

interface Item1616<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1616 { Compact, Expanded, Hidden }

export interface Component1616Props extends BaseProps {
  label?: string;
  initialMode?: Mode1616;
  children?: ReactNode;
}

function computeItems1616(seed: number, size: number): Item1616[] {
  const items: Item1616[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 940) % 997 });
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

export function Component1616({ id, depth, className, onSelect, label = 'Component 1616', initialMode = Mode1616.Compact }: Component1616Props) {
  const [mode, setMode] = useState<Mode1616>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1616(940, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1616.Compact ? Mode1616.Expanded : Mode1616.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1616.Hidden) return null;

  return (
    <section className={classNames('component-1616', className, mode === Mode1616.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1616.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4849 id={id + '-4849'} depth={depth + 1} onSelect={onSelect} />
        <Component4850 id={id + '-4850'} depth={depth + 1} onSelect={onSelect} />
        <Component4851 id={id + '-4851'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

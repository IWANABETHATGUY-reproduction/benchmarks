import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3742 } from '../c37/c3742';
import { Component3743 } from '../c37/c3743';
import { Component3744 } from '../c37/c3744';

interface Item1247<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1247 { Compact, Expanded, Hidden }

export interface Component1247Props extends BaseProps {
  label?: string;
  initialMode?: Mode1247;
  children?: ReactNode;
}

function computeItems1247(seed: number, size: number): Item1247[] {
  const items: Item1247[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 146) % 997 });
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

export function Component1247({ id, depth, className, onSelect, label = 'Component 1247', initialMode = Mode1247.Compact }: Component1247Props) {
  const [mode, setMode] = useState<Mode1247>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1247(146, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1247.Compact ? Mode1247.Expanded : Mode1247.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1247.Hidden) return null;

  return (
    <section className={classNames('component-1247', className, mode === Mode1247.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1247.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3742 id={id + '-3742'} depth={depth + 1} onSelect={onSelect} />
        <Component3743 id={id + '-3743'} depth={depth + 1} onSelect={onSelect} />
        <Component3744 id={id + '-3744'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

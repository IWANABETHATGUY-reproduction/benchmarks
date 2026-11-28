import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3715 } from '../c37/c3715';
import { Component3716 } from '../c37/c3716';
import { Component3717 } from '../c37/c3717';

interface Item1238<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1238 { Compact, Expanded, Hidden }

export interface Component1238Props extends BaseProps {
  label?: string;
  initialMode?: Mode1238;
  children?: ReactNode;
}

function computeItems1238(seed: number, size: number): Item1238[] {
  const items: Item1238[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1238({ id, depth, className, onSelect, label = 'Component 1238', initialMode = Mode1238.Compact }: Component1238Props) {
  const [mode, setMode] = useState<Mode1238>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1238(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1238.Compact ? Mode1238.Expanded : Mode1238.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1238.Hidden) return null;

  return (
    <section className={classNames('component-1238', className, mode === Mode1238.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1238.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3715 id={id + '-3715'} depth={depth + 1} onSelect={onSelect} />
        <Component3716 id={id + '-3716'} depth={depth + 1} onSelect={onSelect} />
        <Component3717 id={id + '-3717'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

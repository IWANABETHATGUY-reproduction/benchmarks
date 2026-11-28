import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1675 } from '../c16/c1675';
import { Component1676 } from '../c16/c1676';
import { Component1677 } from '../c16/c1677';

interface Item558<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode558 { Compact, Expanded, Hidden }

export interface Component558Props extends BaseProps {
  label?: string;
  initialMode?: Mode558;
  children?: ReactNode;
}

function computeItems558(seed: number, size: number): Item558[] {
  const items: Item558[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 50) % 997 });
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

export function Component558({ id, depth, className, onSelect, label = 'Component 558', initialMode = Mode558.Compact }: Component558Props) {
  const [mode, setMode] = useState<Mode558>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems558(50, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode558.Compact ? Mode558.Expanded : Mode558.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode558.Hidden) return null;

  return (
    <section className={classNames('component-558', className, mode === Mode558.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode558.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1675 id={id + '-1675'} depth={depth + 1} onSelect={onSelect} />
        <Component1676 id={id + '-1676'} depth={depth + 1} onSelect={onSelect} />
        <Component1677 id={id + '-1677'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

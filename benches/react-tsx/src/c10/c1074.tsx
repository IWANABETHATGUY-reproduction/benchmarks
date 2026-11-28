import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3223 } from '../c32/c3223';
import { Component3224 } from '../c32/c3224';
import { Component3225 } from '../c32/c3225';

interface Item1074<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1074 { Compact, Expanded, Hidden }

export interface Component1074Props extends BaseProps {
  label?: string;
  initialMode?: Mode1074;
  children?: ReactNode;
}

function computeItems1074(seed: number, size: number): Item1074[] {
  const items: Item1074[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 828) % 997 });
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

export function Component1074({ id, depth, className, onSelect, label = 'Component 1074', initialMode = Mode1074.Compact }: Component1074Props) {
  const [mode, setMode] = useState<Mode1074>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1074(828, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1074.Compact ? Mode1074.Expanded : Mode1074.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1074.Hidden) return null;

  return (
    <section className={classNames('component-1074', className, mode === Mode1074.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1074.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3223 id={id + '-3223'} depth={depth + 1} onSelect={onSelect} />
        <Component3224 id={id + '-3224'} depth={depth + 1} onSelect={onSelect} />
        <Component3225 id={id + '-3225'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

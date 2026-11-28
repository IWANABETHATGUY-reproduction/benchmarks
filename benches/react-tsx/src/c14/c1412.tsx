import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4237 } from '../c42/c4237';
import { Component4238 } from '../c42/c4238';
import { Component4239 } from '../c42/c4239';

interface Item1412<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1412 { Compact, Expanded, Hidden }

export interface Component1412Props extends BaseProps {
  label?: string;
  initialMode?: Mode1412;
  children?: ReactNode;
}

function computeItems1412(seed: number, size: number): Item1412[] {
  const items: Item1412[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 660) % 997 });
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

export function Component1412({ id, depth, className, onSelect, label = 'Component 1412', initialMode = Mode1412.Compact }: Component1412Props) {
  const [mode, setMode] = useState<Mode1412>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1412(660, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1412.Compact ? Mode1412.Expanded : Mode1412.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1412.Hidden) return null;

  return (
    <section className={classNames('component-1412', className, mode === Mode1412.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1412.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4237 id={id + '-4237'} depth={depth + 1} onSelect={onSelect} />
        <Component4238 id={id + '-4238'} depth={depth + 1} onSelect={onSelect} />
        <Component4239 id={id + '-4239'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

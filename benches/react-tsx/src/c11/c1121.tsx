import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3364 } from '../c33/c3364';
import { Component3365 } from '../c33/c3365';
import { Component3366 } from '../c33/c3366';

interface Item1121<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1121 { Compact, Expanded, Hidden }

export interface Component1121Props extends BaseProps {
  label?: string;
  initialMode?: Mode1121;
  children?: ReactNode;
}

function computeItems1121(seed: number, size: number): Item1121[] {
  const items: Item1121[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 652) % 997 });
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

export function Component1121({ id, depth, className, onSelect, label = 'Component 1121', initialMode = Mode1121.Compact }: Component1121Props) {
  const [mode, setMode] = useState<Mode1121>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1121(652, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1121.Compact ? Mode1121.Expanded : Mode1121.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1121.Hidden) return null;

  return (
    <section className={classNames('component-1121', className, mode === Mode1121.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1121.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3364 id={id + '-3364'} depth={depth + 1} onSelect={onSelect} />
        <Component3365 id={id + '-3365'} depth={depth + 1} onSelect={onSelect} />
        <Component3366 id={id + '-3366'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

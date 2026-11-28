import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4144 } from '../c41/c4144';
import { Component4145 } from '../c41/c4145';
import { Component4146 } from '../c41/c4146';

interface Item1381<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1381 { Compact, Expanded, Hidden }

export interface Component1381Props extends BaseProps {
  label?: string;
  initialMode?: Mode1381;
  children?: ReactNode;
}

function computeItems1381(seed: number, size: number): Item1381[] {
  const items: Item1381[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 367) % 997 });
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

export function Component1381({ id, depth, className, onSelect, label = 'Component 1381', initialMode = Mode1381.Compact }: Component1381Props) {
  const [mode, setMode] = useState<Mode1381>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1381(367, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1381.Compact ? Mode1381.Expanded : Mode1381.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1381.Hidden) return null;

  return (
    <section className={classNames('component-1381', className, mode === Mode1381.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1381.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4144 id={id + '-4144'} depth={depth + 1} onSelect={onSelect} />
        <Component4145 id={id + '-4145'} depth={depth + 1} onSelect={onSelect} />
        <Component4146 id={id + '-4146'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

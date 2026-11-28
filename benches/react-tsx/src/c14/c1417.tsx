import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4252 } from '../c42/c4252';
import { Component4253 } from '../c42/c4253';
import { Component4254 } from '../c42/c4254';

interface Item1417<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1417 { Compact, Expanded, Hidden }

export interface Component1417Props extends BaseProps {
  label?: string;
  initialMode?: Mode1417;
  children?: ReactNode;
}

function computeItems1417(seed: number, size: number): Item1417[] {
  const items: Item1417[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 835) % 997 });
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

export function Component1417({ id, depth, className, onSelect, label = 'Component 1417', initialMode = Mode1417.Compact }: Component1417Props) {
  const [mode, setMode] = useState<Mode1417>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1417(835, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1417.Compact ? Mode1417.Expanded : Mode1417.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1417.Hidden) return null;

  return (
    <section className={classNames('component-1417', className, mode === Mode1417.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1417.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4252 id={id + '-4252'} depth={depth + 1} onSelect={onSelect} />
        <Component4253 id={id + '-4253'} depth={depth + 1} onSelect={onSelect} />
        <Component4254 id={id + '-4254'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

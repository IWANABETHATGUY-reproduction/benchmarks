import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4273 } from '../c42/c4273';
import { Component4274 } from '../c42/c4274';
import { Component4275 } from '../c42/c4275';

interface Item1424<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1424 { Compact, Expanded, Hidden }

export interface Component1424Props extends BaseProps {
  label?: string;
  initialMode?: Mode1424;
  children?: ReactNode;
}

function computeItems1424(seed: number, size: number): Item1424[] {
  const items: Item1424[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 963) % 997 });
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

export function Component1424({ id, depth, className, onSelect, label = 'Component 1424', initialMode = Mode1424.Compact }: Component1424Props) {
  const [mode, setMode] = useState<Mode1424>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1424(963, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1424.Compact ? Mode1424.Expanded : Mode1424.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1424.Hidden) return null;

  return (
    <section className={classNames('component-1424', className, mode === Mode1424.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1424.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4273 id={id + '-4273'} depth={depth + 1} onSelect={onSelect} />
        <Component4274 id={id + '-4274'} depth={depth + 1} onSelect={onSelect} />
        <Component4275 id={id + '-4275'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

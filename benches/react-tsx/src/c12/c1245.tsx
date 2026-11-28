import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3736 } from '../c37/c3736';
import { Component3737 } from '../c37/c3737';
import { Component3738 } from '../c37/c3738';

interface Item1245<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1245 { Compact, Expanded, Hidden }

export interface Component1245Props extends BaseProps {
  label?: string;
  initialMode?: Mode1245;
  children?: ReactNode;
}

function computeItems1245(seed: number, size: number): Item1245[] {
  const items: Item1245[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 100) % 997 });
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

export function Component1245({ id, depth, className, onSelect, label = 'Component 1245', initialMode = Mode1245.Compact }: Component1245Props) {
  const [mode, setMode] = useState<Mode1245>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1245(100, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1245.Compact ? Mode1245.Expanded : Mode1245.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1245.Hidden) return null;

  return (
    <section className={classNames('component-1245', className, mode === Mode1245.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1245.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3736 id={id + '-3736'} depth={depth + 1} onSelect={onSelect} />
        <Component3737 id={id + '-3737'} depth={depth + 1} onSelect={onSelect} />
        <Component3738 id={id + '-3738'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

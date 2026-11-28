import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component874 } from '../c8/c874';
import { Component875 } from '../c8/c875';
import { Component876 } from '../c8/c876';

interface Item291<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode291 { Compact, Expanded, Hidden }

export interface Component291Props extends BaseProps {
  label?: string;
  initialMode?: Mode291;
  children?: ReactNode;
}

function computeItems291(seed: number, size: number): Item291[] {
  const items: Item291[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 885) % 997 });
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

export function Component291({ id, depth, className, onSelect, label = 'Component 291', initialMode = Mode291.Compact }: Component291Props) {
  const [mode, setMode] = useState<Mode291>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems291(885, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode291.Compact ? Mode291.Expanded : Mode291.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode291.Hidden) return null;

  return (
    <section className={classNames('component-291', className, mode === Mode291.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode291.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component874 id={id + '-874'} depth={depth + 1} onSelect={onSelect} />
        <Component875 id={id + '-875'} depth={depth + 1} onSelect={onSelect} />
        <Component876 id={id + '-876'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

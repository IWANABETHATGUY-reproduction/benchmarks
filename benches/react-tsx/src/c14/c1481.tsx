import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4444 } from '../c44/c4444';
import { Component4445 } from '../c44/c4445';
import { Component4446 } from '../c44/c4446';

interface Item1481<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1481 { Compact, Expanded, Hidden }

export interface Component1481Props extends BaseProps {
  label?: string;
  initialMode?: Mode1481;
  children?: ReactNode;
}

function computeItems1481(seed: number, size: number): Item1481[] {
  const items: Item1481[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 154) % 997 });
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

export function Component1481({ id, depth, className, onSelect, label = 'Component 1481', initialMode = Mode1481.Compact }: Component1481Props) {
  const [mode, setMode] = useState<Mode1481>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1481(154, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1481.Compact ? Mode1481.Expanded : Mode1481.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1481.Hidden) return null;

  return (
    <section className={classNames('component-1481', className, mode === Mode1481.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1481.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4444 id={id + '-4444'} depth={depth + 1} onSelect={onSelect} />
        <Component4445 id={id + '-4445'} depth={depth + 1} onSelect={onSelect} />
        <Component4446 id={id + '-4446'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3445 } from '../c34/c3445';
import { Component3446 } from '../c34/c3446';
import { Component3447 } from '../c34/c3447';

interface Item1148<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1148 { Compact, Expanded, Hidden }

export interface Component1148Props extends BaseProps {
  label?: string;
  initialMode?: Mode1148;
  children?: ReactNode;
}

function computeItems1148(seed: number, size: number): Item1148[] {
  const items: Item1148[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 751) % 997 });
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

export function Component1148({ id, depth, className, onSelect, label = 'Component 1148', initialMode = Mode1148.Compact }: Component1148Props) {
  const [mode, setMode] = useState<Mode1148>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1148(751, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1148.Compact ? Mode1148.Expanded : Mode1148.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1148.Hidden) return null;

  return (
    <section className={classNames('component-1148', className, mode === Mode1148.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1148.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3445 id={id + '-3445'} depth={depth + 1} onSelect={onSelect} />
        <Component3446 id={id + '-3446'} depth={depth + 1} onSelect={onSelect} />
        <Component3447 id={id + '-3447'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

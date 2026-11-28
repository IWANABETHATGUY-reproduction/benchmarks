import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4381 } from '../c43/c4381';
import { Component4382 } from '../c43/c4382';
import { Component4383 } from '../c43/c4383';

interface Item1460<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1460 { Compact, Expanded, Hidden }

export interface Component1460Props extends BaseProps {
  label?: string;
  initialMode?: Mode1460;
  children?: ReactNode;
}

function computeItems1460(seed: number, size: number): Item1460[] {
  const items: Item1460[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 487) % 997 });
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

export function Component1460({ id, depth, className, onSelect, label = 'Component 1460', initialMode = Mode1460.Compact }: Component1460Props) {
  const [mode, setMode] = useState<Mode1460>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1460(487, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1460.Compact ? Mode1460.Expanded : Mode1460.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1460.Hidden) return null;

  return (
    <section className={classNames('component-1460', className, mode === Mode1460.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1460.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4381 id={id + '-4381'} depth={depth + 1} onSelect={onSelect} />
        <Component4382 id={id + '-4382'} depth={depth + 1} onSelect={onSelect} />
        <Component4383 id={id + '-4383'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

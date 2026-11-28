import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1381 } from '../c13/c1381';
import { Component1382 } from '../c13/c1382';
import { Component1383 } from '../c13/c1383';

interface Item460<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode460 { Compact, Expanded, Hidden }

export interface Component460Props extends BaseProps {
  label?: string;
  initialMode?: Mode460;
  children?: ReactNode;
}

function computeItems460(seed: number, size: number): Item460[] {
  const items: Item460[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 72) % 997 });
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

export function Component460({ id, depth, className, onSelect, label = 'Component 460', initialMode = Mode460.Compact }: Component460Props) {
  const [mode, setMode] = useState<Mode460>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems460(72, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode460.Compact ? Mode460.Expanded : Mode460.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode460.Hidden) return null;

  return (
    <section className={classNames('component-460', className, mode === Mode460.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode460.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1381 id={id + '-1381'} depth={depth + 1} onSelect={onSelect} />
        <Component1382 id={id + '-1382'} depth={depth + 1} onSelect={onSelect} />
        <Component1383 id={id + '-1383'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

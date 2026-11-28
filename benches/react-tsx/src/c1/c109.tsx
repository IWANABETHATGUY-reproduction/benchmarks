import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component328 } from '../c3/c328';
import { Component329 } from '../c3/c329';
import { Component330 } from '../c3/c330';

interface Item109<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode109 { Compact, Expanded, Hidden }

export interface Component109Props extends BaseProps {
  label?: string;
  initialMode?: Mode109;
  children?: ReactNode;
}

function computeItems109(seed: number, size: number): Item109[] {
  const items: Item109[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 870) % 997 });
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

export function Component109({ id, depth, className, onSelect, label = 'Component 109', initialMode = Mode109.Compact }: Component109Props) {
  const [mode, setMode] = useState<Mode109>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems109(870, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode109.Compact ? Mode109.Expanded : Mode109.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode109.Hidden) return null;

  return (
    <section className={classNames('component-109', className, mode === Mode109.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode109.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component328 id={id + '-328'} depth={depth + 1} onSelect={onSelect} />
        <Component329 id={id + '-329'} depth={depth + 1} onSelect={onSelect} />
        <Component330 id={id + '-330'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

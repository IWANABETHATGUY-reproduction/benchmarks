import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4015 } from '../c40/c4015';
import { Component4016 } from '../c40/c4016';
import { Component4017 } from '../c40/c4017';

interface Item1338<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1338 { Compact, Expanded, Hidden }

export interface Component1338Props extends BaseProps {
  label?: string;
  initialMode?: Mode1338;
  children?: ReactNode;
}

function computeItems1338(seed: number, size: number): Item1338[] {
  const items: Item1338[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 229) % 997 });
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

export function Component1338({ id, depth, className, onSelect, label = 'Component 1338', initialMode = Mode1338.Compact }: Component1338Props) {
  const [mode, setMode] = useState<Mode1338>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1338(229, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1338.Compact ? Mode1338.Expanded : Mode1338.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1338.Hidden) return null;

  return (
    <section className={classNames('component-1338', className, mode === Mode1338.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1338.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4015 id={id + '-4015'} depth={depth + 1} onSelect={onSelect} />
        <Component4016 id={id + '-4016'} depth={depth + 1} onSelect={onSelect} />
        <Component4017 id={id + '-4017'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

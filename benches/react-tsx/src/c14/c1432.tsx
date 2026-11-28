import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4297 } from '../c42/c4297';
import { Component4298 } from '../c42/c4298';
import { Component4299 } from '../c42/c4299';

interface Item1432<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1432 { Compact, Expanded, Hidden }

export interface Component1432Props extends BaseProps {
  label?: string;
  initialMode?: Mode1432;
  children?: ReactNode;
}

function computeItems1432(seed: number, size: number): Item1432[] {
  const items: Item1432[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 468) % 997 });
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

export function Component1432({ id, depth, className, onSelect, label = 'Component 1432', initialMode = Mode1432.Compact }: Component1432Props) {
  const [mode, setMode] = useState<Mode1432>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1432(468, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1432.Compact ? Mode1432.Expanded : Mode1432.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1432.Hidden) return null;

  return (
    <section className={classNames('component-1432', className, mode === Mode1432.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1432.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4297 id={id + '-4297'} depth={depth + 1} onSelect={onSelect} />
        <Component4298 id={id + '-4298'} depth={depth + 1} onSelect={onSelect} />
        <Component4299 id={id + '-4299'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

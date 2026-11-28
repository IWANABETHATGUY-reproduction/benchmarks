import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4186 } from '../c41/c4186';
import { Component4187 } from '../c41/c4187';
import { Component4188 } from '../c41/c4188';

interface Item1395<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1395 { Compact, Expanded, Hidden }

export interface Component1395Props extends BaseProps {
  label?: string;
  initialMode?: Mode1395;
  children?: ReactNode;
}

function computeItems1395(seed: number, size: number): Item1395[] {
  const items: Item1395[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 391) % 997 });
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

export function Component1395({ id, depth, className, onSelect, label = 'Component 1395', initialMode = Mode1395.Compact }: Component1395Props) {
  const [mode, setMode] = useState<Mode1395>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1395(391, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1395.Compact ? Mode1395.Expanded : Mode1395.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1395.Hidden) return null;

  return (
    <section className={classNames('component-1395', className, mode === Mode1395.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1395.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4186 id={id + '-4186'} depth={depth + 1} onSelect={onSelect} />
        <Component4187 id={id + '-4187'} depth={depth + 1} onSelect={onSelect} />
        <Component4188 id={id + '-4188'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4387 } from '../c43/c4387';
import { Component4388 } from '../c43/c4388';
import { Component4389 } from '../c43/c4389';

interface Item1462<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1462 { Compact, Expanded, Hidden }

export interface Component1462Props extends BaseProps {
  label?: string;
  initialMode?: Mode1462;
  children?: ReactNode;
}

function computeItems1462(seed: number, size: number): Item1462[] {
  const items: Item1462[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 159) % 997 });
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

export function Component1462({ id, depth, className, onSelect, label = 'Component 1462', initialMode = Mode1462.Compact }: Component1462Props) {
  const [mode, setMode] = useState<Mode1462>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1462(159, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1462.Compact ? Mode1462.Expanded : Mode1462.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1462.Hidden) return null;

  return (
    <section className={classNames('component-1462', className, mode === Mode1462.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1462.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4387 id={id + '-4387'} depth={depth + 1} onSelect={onSelect} />
        <Component4388 id={id + '-4388'} depth={depth + 1} onSelect={onSelect} />
        <Component4389 id={id + '-4389'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

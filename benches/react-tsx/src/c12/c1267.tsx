import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3802 } from '../c38/c3802';
import { Component3803 } from '../c38/c3803';
import { Component3804 } from '../c38/c3804';

interface Item1267<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1267 { Compact, Expanded, Hidden }

export interface Component1267Props extends BaseProps {
  label?: string;
  initialMode?: Mode1267;
  children?: ReactNode;
}

function computeItems1267(seed: number, size: number): Item1267[] {
  const items: Item1267[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 740) % 997 });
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

export function Component1267({ id, depth, className, onSelect, label = 'Component 1267', initialMode = Mode1267.Compact }: Component1267Props) {
  const [mode, setMode] = useState<Mode1267>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1267(740, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1267.Compact ? Mode1267.Expanded : Mode1267.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1267.Hidden) return null;

  return (
    <section className={classNames('component-1267', className, mode === Mode1267.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1267.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3802 id={id + '-3802'} depth={depth + 1} onSelect={onSelect} />
        <Component3803 id={id + '-3803'} depth={depth + 1} onSelect={onSelect} />
        <Component3804 id={id + '-3804'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

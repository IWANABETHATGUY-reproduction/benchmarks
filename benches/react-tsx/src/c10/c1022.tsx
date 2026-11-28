import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3067 } from '../c30/c3067';
import { Component3068 } from '../c30/c3068';
import { Component3069 } from '../c30/c3069';

interface Item1022<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1022 { Compact, Expanded, Hidden }

export interface Component1022Props extends BaseProps {
  label?: string;
  initialMode?: Mode1022;
  children?: ReactNode;
}

function computeItems1022(seed: number, size: number): Item1022[] {
  const items: Item1022[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 840) % 997 });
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

export function Component1022({ id, depth, className, onSelect, label = 'Component 1022', initialMode = Mode1022.Compact }: Component1022Props) {
  const [mode, setMode] = useState<Mode1022>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1022(840, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1022.Compact ? Mode1022.Expanded : Mode1022.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1022.Hidden) return null;

  return (
    <section className={classNames('component-1022', className, mode === Mode1022.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1022.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3067 id={id + '-3067'} depth={depth + 1} onSelect={onSelect} />
        <Component3068 id={id + '-3068'} depth={depth + 1} onSelect={onSelect} />
        <Component3069 id={id + '-3069'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

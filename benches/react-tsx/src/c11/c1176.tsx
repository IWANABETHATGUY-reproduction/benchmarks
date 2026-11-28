import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3529 } from '../c35/c3529';
import { Component3530 } from '../c35/c3530';
import { Component3531 } from '../c35/c3531';

interface Item1176<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1176 { Compact, Expanded, Hidden }

export interface Component1176Props extends BaseProps {
  label?: string;
  initialMode?: Mode1176;
  children?: ReactNode;
}

function computeItems1176(seed: number, size: number): Item1176[] {
  const items: Item1176[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 687) % 997 });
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

export function Component1176({ id, depth, className, onSelect, label = 'Component 1176', initialMode = Mode1176.Compact }: Component1176Props) {
  const [mode, setMode] = useState<Mode1176>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1176(687, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1176.Compact ? Mode1176.Expanded : Mode1176.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1176.Hidden) return null;

  return (
    <section className={classNames('component-1176', className, mode === Mode1176.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1176.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3529 id={id + '-3529'} depth={depth + 1} onSelect={onSelect} />
        <Component3530 id={id + '-3530'} depth={depth + 1} onSelect={onSelect} />
        <Component3531 id={id + '-3531'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

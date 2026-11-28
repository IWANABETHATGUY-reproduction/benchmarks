import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3211 } from '../c32/c3211';
import { Component3212 } from '../c32/c3212';
import { Component3213 } from '../c32/c3213';

interface Item1070<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1070 { Compact, Expanded, Hidden }

export interface Component1070Props extends BaseProps {
  label?: string;
  initialMode?: Mode1070;
  children?: ReactNode;
}

function computeItems1070(seed: number, size: number): Item1070[] {
  const items: Item1070[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 326) % 997 });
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

export function Component1070({ id, depth, className, onSelect, label = 'Component 1070', initialMode = Mode1070.Compact }: Component1070Props) {
  const [mode, setMode] = useState<Mode1070>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1070(326, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1070.Compact ? Mode1070.Expanded : Mode1070.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1070.Hidden) return null;

  return (
    <section className={classNames('component-1070', className, mode === Mode1070.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1070.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3211 id={id + '-3211'} depth={depth + 1} onSelect={onSelect} />
        <Component3212 id={id + '-3212'} depth={depth + 1} onSelect={onSelect} />
        <Component3213 id={id + '-3213'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3844 } from '../c38/c3844';
import { Component3845 } from '../c38/c3845';
import { Component3846 } from '../c38/c3846';

interface Item1281<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1281 { Compact, Expanded, Hidden }

export interface Component1281Props extends BaseProps {
  label?: string;
  initialMode?: Mode1281;
  children?: ReactNode;
}

function computeItems1281(seed: number, size: number): Item1281[] {
  const items: Item1281[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 531) % 997 });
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

export function Component1281({ id, depth, className, onSelect, label = 'Component 1281', initialMode = Mode1281.Compact }: Component1281Props) {
  const [mode, setMode] = useState<Mode1281>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1281(531, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1281.Compact ? Mode1281.Expanded : Mode1281.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1281.Hidden) return null;

  return (
    <section className={classNames('component-1281', className, mode === Mode1281.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1281.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3844 id={id + '-3844'} depth={depth + 1} onSelect={onSelect} />
        <Component3845 id={id + '-3845'} depth={depth + 1} onSelect={onSelect} />
        <Component3846 id={id + '-3846'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

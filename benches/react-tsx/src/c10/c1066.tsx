import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3199 } from '../c31/c3199';
import { Component3200 } from '../c32/c3200';
import { Component3201 } from '../c32/c3201';

interface Item1066<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1066 { Compact, Expanded, Hidden }

export interface Component1066Props extends BaseProps {
  label?: string;
  initialMode?: Mode1066;
  children?: ReactNode;
}

function computeItems1066(seed: number, size: number): Item1066[] {
  const items: Item1066[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 28) % 997 });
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

export function Component1066({ id, depth, className, onSelect, label = 'Component 1066', initialMode = Mode1066.Compact }: Component1066Props) {
  const [mode, setMode] = useState<Mode1066>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1066(28, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1066.Compact ? Mode1066.Expanded : Mode1066.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1066.Hidden) return null;

  return (
    <section className={classNames('component-1066', className, mode === Mode1066.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1066.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3199 id={id + '-3199'} depth={depth + 1} onSelect={onSelect} />
        <Component3200 id={id + '-3200'} depth={depth + 1} onSelect={onSelect} />
        <Component3201 id={id + '-3201'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

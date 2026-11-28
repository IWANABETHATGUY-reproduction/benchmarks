import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3136 } from '../c31/c3136';
import { Component3137 } from '../c31/c3137';
import { Component3138 } from '../c31/c3138';

interface Item1045<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1045 { Compact, Expanded, Hidden }

export interface Component1045Props extends BaseProps {
  label?: string;
  initialMode?: Mode1045;
  children?: ReactNode;
}

function computeItems1045(seed: number, size: number): Item1045[] {
  const items: Item1045[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 841) % 997 });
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

export function Component1045({ id, depth, className, onSelect, label = 'Component 1045', initialMode = Mode1045.Compact }: Component1045Props) {
  const [mode, setMode] = useState<Mode1045>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1045(841, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1045.Compact ? Mode1045.Expanded : Mode1045.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1045.Hidden) return null;

  return (
    <section className={classNames('component-1045', className, mode === Mode1045.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1045.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3136 id={id + '-3136'} depth={depth + 1} onSelect={onSelect} />
        <Component3137 id={id + '-3137'} depth={depth + 1} onSelect={onSelect} />
        <Component3138 id={id + '-3138'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

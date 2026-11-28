import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3181 } from '../c31/c3181';
import { Component3182 } from '../c31/c3182';
import { Component3183 } from '../c31/c3183';

interface Item1060<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1060 { Compact, Expanded, Hidden }

export interface Component1060Props extends BaseProps {
  label?: string;
  initialMode?: Mode1060;
  children?: ReactNode;
}

function computeItems1060(seed: number, size: number): Item1060[] {
  const items: Item1060[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component1060({ id, depth, className, onSelect, label = 'Component 1060', initialMode = Mode1060.Compact }: Component1060Props) {
  const [mode, setMode] = useState<Mode1060>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1060(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1060.Compact ? Mode1060.Expanded : Mode1060.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1060.Hidden) return null;

  return (
    <section className={classNames('component-1060', className, mode === Mode1060.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1060.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3181 id={id + '-3181'} depth={depth + 1} onSelect={onSelect} />
        <Component3182 id={id + '-3182'} depth={depth + 1} onSelect={onSelect} />
        <Component3183 id={id + '-3183'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3847 } from '../c38/c3847';
import { Component3848 } from '../c38/c3848';
import { Component3849 } from '../c38/c3849';

interface Item1282<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1282 { Compact, Expanded, Hidden }

export interface Component1282Props extends BaseProps {
  label?: string;
  initialMode?: Mode1282;
  children?: ReactNode;
}

function computeItems1282(seed: number, size: number): Item1282[] {
  const items: Item1282[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 379) % 997 });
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

export function Component1282({ id, depth, className, onSelect, label = 'Component 1282', initialMode = Mode1282.Compact }: Component1282Props) {
  const [mode, setMode] = useState<Mode1282>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1282(379, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1282.Compact ? Mode1282.Expanded : Mode1282.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1282.Hidden) return null;

  return (
    <section className={classNames('component-1282', className, mode === Mode1282.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1282.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3847 id={id + '-3847'} depth={depth + 1} onSelect={onSelect} />
        <Component3848 id={id + '-3848'} depth={depth + 1} onSelect={onSelect} />
        <Component3849 id={id + '-3849'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

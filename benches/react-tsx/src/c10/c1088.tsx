import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3265 } from '../c32/c3265';
import { Component3266 } from '../c32/c3266';
import { Component3267 } from '../c32/c3267';

interface Item1088<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1088 { Compact, Expanded, Hidden }

export interface Component1088Props extends BaseProps {
  label?: string;
  initialMode?: Mode1088;
  children?: ReactNode;
}

function computeItems1088(seed: number, size: number): Item1088[] {
  const items: Item1088[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 466) % 997 });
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

export function Component1088({ id, depth, className, onSelect, label = 'Component 1088', initialMode = Mode1088.Compact }: Component1088Props) {
  const [mode, setMode] = useState<Mode1088>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1088(466, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1088.Compact ? Mode1088.Expanded : Mode1088.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1088.Hidden) return null;

  return (
    <section className={classNames('component-1088', className, mode === Mode1088.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1088.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3265 id={id + '-3265'} depth={depth + 1} onSelect={onSelect} />
        <Component3266 id={id + '-3266'} depth={depth + 1} onSelect={onSelect} />
        <Component3267 id={id + '-3267'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

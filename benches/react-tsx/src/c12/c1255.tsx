import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3766 } from '../c37/c3766';
import { Component3767 } from '../c37/c3767';
import { Component3768 } from '../c37/c3768';

interface Item1255<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1255 { Compact, Expanded, Hidden }

export interface Component1255Props extends BaseProps {
  label?: string;
  initialMode?: Mode1255;
  children?: ReactNode;
}

function computeItems1255(seed: number, size: number): Item1255[] {
  const items: Item1255[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 396) % 997 });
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

export function Component1255({ id, depth, className, onSelect, label = 'Component 1255', initialMode = Mode1255.Compact }: Component1255Props) {
  const [mode, setMode] = useState<Mode1255>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1255(396, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1255.Compact ? Mode1255.Expanded : Mode1255.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1255.Hidden) return null;

  return (
    <section className={classNames('component-1255', className, mode === Mode1255.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1255.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3766 id={id + '-3766'} depth={depth + 1} onSelect={onSelect} />
        <Component3767 id={id + '-3767'} depth={depth + 1} onSelect={onSelect} />
        <Component3768 id={id + '-3768'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

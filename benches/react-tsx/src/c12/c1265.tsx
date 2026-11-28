import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3796 } from '../c37/c3796';
import { Component3797 } from '../c37/c3797';
import { Component3798 } from '../c37/c3798';

interface Item1265<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1265 { Compact, Expanded, Hidden }

export interface Component1265Props extends BaseProps {
  label?: string;
  initialMode?: Mode1265;
  children?: ReactNode;
}

function computeItems1265(seed: number, size: number): Item1265[] {
  const items: Item1265[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 89) % 997 });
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

export function Component1265({ id, depth, className, onSelect, label = 'Component 1265', initialMode = Mode1265.Compact }: Component1265Props) {
  const [mode, setMode] = useState<Mode1265>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1265(89, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1265.Compact ? Mode1265.Expanded : Mode1265.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1265.Hidden) return null;

  return (
    <section className={classNames('component-1265', className, mode === Mode1265.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1265.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3796 id={id + '-3796'} depth={depth + 1} onSelect={onSelect} />
        <Component3797 id={id + '-3797'} depth={depth + 1} onSelect={onSelect} />
        <Component3798 id={id + '-3798'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

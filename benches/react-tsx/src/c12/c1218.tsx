import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3655 } from '../c36/c3655';
import { Component3656 } from '../c36/c3656';
import { Component3657 } from '../c36/c3657';

interface Item1218<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1218 { Compact, Expanded, Hidden }

export interface Component1218Props extends BaseProps {
  label?: string;
  initialMode?: Mode1218;
  children?: ReactNode;
}

function computeItems1218(seed: number, size: number): Item1218[] {
  const items: Item1218[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 39) % 997 });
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

export function Component1218({ id, depth, className, onSelect, label = 'Component 1218', initialMode = Mode1218.Compact }: Component1218Props) {
  const [mode, setMode] = useState<Mode1218>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1218(39, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1218.Compact ? Mode1218.Expanded : Mode1218.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1218.Hidden) return null;

  return (
    <section className={classNames('component-1218', className, mode === Mode1218.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1218.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3655 id={id + '-3655'} depth={depth + 1} onSelect={onSelect} />
        <Component3656 id={id + '-3656'} depth={depth + 1} onSelect={onSelect} />
        <Component3657 id={id + '-3657'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

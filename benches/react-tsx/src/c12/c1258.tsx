import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3775 } from '../c37/c3775';
import { Component3776 } from '../c37/c3776';
import { Component3777 } from '../c37/c3777';

interface Item1258<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1258 { Compact, Expanded, Hidden }

export interface Component1258Props extends BaseProps {
  label?: string;
  initialMode?: Mode1258;
  children?: ReactNode;
}

function computeItems1258(seed: number, size: number): Item1258[] {
  const items: Item1258[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 720) % 997 });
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

export function Component1258({ id, depth, className, onSelect, label = 'Component 1258', initialMode = Mode1258.Compact }: Component1258Props) {
  const [mode, setMode] = useState<Mode1258>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1258(720, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1258.Compact ? Mode1258.Expanded : Mode1258.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1258.Hidden) return null;

  return (
    <section className={classNames('component-1258', className, mode === Mode1258.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1258.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3775 id={id + '-3775'} depth={depth + 1} onSelect={onSelect} />
        <Component3776 id={id + '-3776'} depth={depth + 1} onSelect={onSelect} />
        <Component3777 id={id + '-3777'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

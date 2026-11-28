import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3781 } from '../c37/c3781';
import { Component3782 } from '../c37/c3782';
import { Component3783 } from '../c37/c3783';

interface Item1260<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1260 { Compact, Expanded, Hidden }

export interface Component1260Props extends BaseProps {
  label?: string;
  initialMode?: Mode1260;
  children?: ReactNode;
}

function computeItems1260(seed: number, size: number): Item1260[] {
  const items: Item1260[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 707) % 997 });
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

export function Component1260({ id, depth, className, onSelect, label = 'Component 1260', initialMode = Mode1260.Compact }: Component1260Props) {
  const [mode, setMode] = useState<Mode1260>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1260(707, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1260.Compact ? Mode1260.Expanded : Mode1260.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1260.Hidden) return null;

  return (
    <section className={classNames('component-1260', className, mode === Mode1260.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1260.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3781 id={id + '-3781'} depth={depth + 1} onSelect={onSelect} />
        <Component3782 id={id + '-3782'} depth={depth + 1} onSelect={onSelect} />
        <Component3783 id={id + '-3783'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3721 } from '../c37/c3721';
import { Component3722 } from '../c37/c3722';
import { Component3723 } from '../c37/c3723';

interface Item1240<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1240 { Compact, Expanded, Hidden }

export interface Component1240Props extends BaseProps {
  label?: string;
  initialMode?: Mode1240;
  children?: ReactNode;
}

function computeItems1240(seed: number, size: number): Item1240[] {
  const items: Item1240[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 432) % 997 });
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

export function Component1240({ id, depth, className, onSelect, label = 'Component 1240', initialMode = Mode1240.Compact }: Component1240Props) {
  const [mode, setMode] = useState<Mode1240>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1240(432, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1240.Compact ? Mode1240.Expanded : Mode1240.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1240.Hidden) return null;

  return (
    <section className={classNames('component-1240', className, mode === Mode1240.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1240.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3721 id={id + '-3721'} depth={depth + 1} onSelect={onSelect} />
        <Component3722 id={id + '-3722'} depth={depth + 1} onSelect={onSelect} />
        <Component3723 id={id + '-3723'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

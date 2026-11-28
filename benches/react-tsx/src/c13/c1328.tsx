import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3985 } from '../c39/c3985';
import { Component3986 } from '../c39/c3986';
import { Component3987 } from '../c39/c3987';

interface Item1328<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1328 { Compact, Expanded, Hidden }

export interface Component1328Props extends BaseProps {
  label?: string;
  initialMode?: Mode1328;
  children?: ReactNode;
}

function computeItems1328(seed: number, size: number): Item1328[] {
  const items: Item1328[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 869) % 997 });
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

export function Component1328({ id, depth, className, onSelect, label = 'Component 1328', initialMode = Mode1328.Compact }: Component1328Props) {
  const [mode, setMode] = useState<Mode1328>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1328(869, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1328.Compact ? Mode1328.Expanded : Mode1328.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1328.Hidden) return null;

  return (
    <section className={classNames('component-1328', className, mode === Mode1328.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1328.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3985 id={id + '-3985'} depth={depth + 1} onSelect={onSelect} />
        <Component3986 id={id + '-3986'} depth={depth + 1} onSelect={onSelect} />
        <Component3987 id={id + '-3987'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4786 } from '../c47/c4786';
import { Component4787 } from '../c47/c4787';
import { Component4788 } from '../c47/c4788';

interface Item1595<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1595 { Compact, Expanded, Hidden }

export interface Component1595Props extends BaseProps {
  label?: string;
  initialMode?: Mode1595;
  children?: ReactNode;
}

function computeItems1595(seed: number, size: number): Item1595[] {
  const items: Item1595[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 342) % 997 });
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

export function Component1595({ id, depth, className, onSelect, label = 'Component 1595', initialMode = Mode1595.Compact }: Component1595Props) {
  const [mode, setMode] = useState<Mode1595>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1595(342, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1595.Compact ? Mode1595.Expanded : Mode1595.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1595.Hidden) return null;

  return (
    <section className={classNames('component-1595', className, mode === Mode1595.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1595.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4786 id={id + '-4786'} depth={depth + 1} onSelect={onSelect} />
        <Component4787 id={id + '-4787'} depth={depth + 1} onSelect={onSelect} />
        <Component4788 id={id + '-4788'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

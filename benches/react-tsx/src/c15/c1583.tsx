import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4750 } from '../c47/c4750';
import { Component4751 } from '../c47/c4751';
import { Component4752 } from '../c47/c4752';

interface Item1583<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1583 { Compact, Expanded, Hidden }

export interface Component1583Props extends BaseProps {
  label?: string;
  initialMode?: Mode1583;
  children?: ReactNode;
}

function computeItems1583(seed: number, size: number): Item1583[] {
  const items: Item1583[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 799) % 997 });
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

export function Component1583({ id, depth, className, onSelect, label = 'Component 1583', initialMode = Mode1583.Compact }: Component1583Props) {
  const [mode, setMode] = useState<Mode1583>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1583(799, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1583.Compact ? Mode1583.Expanded : Mode1583.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1583.Hidden) return null;

  return (
    <section className={classNames('component-1583', className, mode === Mode1583.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1583.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4750 id={id + '-4750'} depth={depth + 1} onSelect={onSelect} />
        <Component4751 id={id + '-4751'} depth={depth + 1} onSelect={onSelect} />
        <Component4752 id={id + '-4752'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4777 } from '../c47/c4777';
import { Component4778 } from '../c47/c4778';
import { Component4779 } from '../c47/c4779';

interface Item1592<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1592 { Compact, Expanded, Hidden }

export interface Component1592Props extends BaseProps {
  label?: string;
  initialMode?: Mode1592;
  children?: ReactNode;
}

function computeItems1592(seed: number, size: number): Item1592[] {
  const items: Item1592[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 231) % 997 });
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

export function Component1592({ id, depth, className, onSelect, label = 'Component 1592', initialMode = Mode1592.Compact }: Component1592Props) {
  const [mode, setMode] = useState<Mode1592>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1592(231, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1592.Compact ? Mode1592.Expanded : Mode1592.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1592.Hidden) return null;

  return (
    <section className={classNames('component-1592', className, mode === Mode1592.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1592.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4777 id={id + '-4777'} depth={depth + 1} onSelect={onSelect} />
        <Component4778 id={id + '-4778'} depth={depth + 1} onSelect={onSelect} />
        <Component4779 id={id + '-4779'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

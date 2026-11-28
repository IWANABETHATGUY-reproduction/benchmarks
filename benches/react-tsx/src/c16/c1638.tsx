import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4915 } from '../c49/c4915';
import { Component4916 } from '../c49/c4916';
import { Component4917 } from '../c49/c4917';

interface Item1638<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1638 { Compact, Expanded, Hidden }

export interface Component1638Props extends BaseProps {
  label?: string;
  initialMode?: Mode1638;
  children?: ReactNode;
}

function computeItems1638(seed: number, size: number): Item1638[] {
  const items: Item1638[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 204) % 997 });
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

export function Component1638({ id, depth, className, onSelect, label = 'Component 1638', initialMode = Mode1638.Compact }: Component1638Props) {
  const [mode, setMode] = useState<Mode1638>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1638(204, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1638.Compact ? Mode1638.Expanded : Mode1638.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1638.Hidden) return null;

  return (
    <section className={classNames('component-1638', className, mode === Mode1638.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1638.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4915 id={id + '-4915'} depth={depth + 1} onSelect={onSelect} />
        <Component4916 id={id + '-4916'} depth={depth + 1} onSelect={onSelect} />
        <Component4917 id={id + '-4917'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

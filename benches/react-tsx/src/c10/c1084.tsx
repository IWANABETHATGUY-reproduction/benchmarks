import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3253 } from '../c32/c3253';
import { Component3254 } from '../c32/c3254';
import { Component3255 } from '../c32/c3255';

interface Item1084<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1084 { Compact, Expanded, Hidden }

export interface Component1084Props extends BaseProps {
  label?: string;
  initialMode?: Mode1084;
  children?: ReactNode;
}

function computeItems1084(seed: number, size: number): Item1084[] {
  const items: Item1084[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 323) % 997 });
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

export function Component1084({ id, depth, className, onSelect, label = 'Component 1084', initialMode = Mode1084.Compact }: Component1084Props) {
  const [mode, setMode] = useState<Mode1084>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1084(323, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1084.Compact ? Mode1084.Expanded : Mode1084.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1084.Hidden) return null;

  return (
    <section className={classNames('component-1084', className, mode === Mode1084.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1084.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3253 id={id + '-3253'} depth={depth + 1} onSelect={onSelect} />
        <Component3254 id={id + '-3254'} depth={depth + 1} onSelect={onSelect} />
        <Component3255 id={id + '-3255'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

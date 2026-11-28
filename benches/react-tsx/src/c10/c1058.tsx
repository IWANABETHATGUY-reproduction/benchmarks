import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3175 } from '../c31/c3175';
import { Component3176 } from '../c31/c3176';
import { Component3177 } from '../c31/c3177';

interface Item1058<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1058 { Compact, Expanded, Hidden }

export interface Component1058Props extends BaseProps {
  label?: string;
  initialMode?: Mode1058;
  children?: ReactNode;
}

function computeItems1058(seed: number, size: number): Item1058[] {
  const items: Item1058[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 742) % 997 });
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

export function Component1058({ id, depth, className, onSelect, label = 'Component 1058', initialMode = Mode1058.Compact }: Component1058Props) {
  const [mode, setMode] = useState<Mode1058>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1058(742, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1058.Compact ? Mode1058.Expanded : Mode1058.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1058.Hidden) return null;

  return (
    <section className={classNames('component-1058', className, mode === Mode1058.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1058.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3175 id={id + '-3175'} depth={depth + 1} onSelect={onSelect} />
        <Component3176 id={id + '-3176'} depth={depth + 1} onSelect={onSelect} />
        <Component3177 id={id + '-3177'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3490 } from '../c34/c3490';
import { Component3491 } from '../c34/c3491';
import { Component3492 } from '../c34/c3492';

interface Item1163<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1163 { Compact, Expanded, Hidden }

export interface Component1163Props extends BaseProps {
  label?: string;
  initialMode?: Mode1163;
  children?: ReactNode;
}

function computeItems1163(seed: number, size: number): Item1163[] {
  const items: Item1163[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 373) % 997 });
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

export function Component1163({ id, depth, className, onSelect, label = 'Component 1163', initialMode = Mode1163.Compact }: Component1163Props) {
  const [mode, setMode] = useState<Mode1163>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1163(373, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1163.Compact ? Mode1163.Expanded : Mode1163.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1163.Hidden) return null;

  return (
    <section className={classNames('component-1163', className, mode === Mode1163.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1163.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3490 id={id + '-3490'} depth={depth + 1} onSelect={onSelect} />
        <Component3491 id={id + '-3491'} depth={depth + 1} onSelect={onSelect} />
        <Component3492 id={id + '-3492'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4192 } from '../c41/c4192';
import { Component4193 } from '../c41/c4193';
import { Component4194 } from '../c41/c4194';

interface Item1397<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1397 { Compact, Expanded, Hidden }

export interface Component1397Props extends BaseProps {
  label?: string;
  initialMode?: Mode1397;
  children?: ReactNode;
}

function computeItems1397(seed: number, size: number): Item1397[] {
  const items: Item1397[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 577) % 997 });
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

export function Component1397({ id, depth, className, onSelect, label = 'Component 1397', initialMode = Mode1397.Compact }: Component1397Props) {
  const [mode, setMode] = useState<Mode1397>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1397(577, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1397.Compact ? Mode1397.Expanded : Mode1397.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1397.Hidden) return null;

  return (
    <section className={classNames('component-1397', className, mode === Mode1397.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1397.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4192 id={id + '-4192'} depth={depth + 1} onSelect={onSelect} />
        <Component4193 id={id + '-4193'} depth={depth + 1} onSelect={onSelect} />
        <Component4194 id={id + '-4194'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

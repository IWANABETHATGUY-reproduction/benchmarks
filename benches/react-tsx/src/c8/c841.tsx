import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2524 } from '../c25/c2524';
import { Component2525 } from '../c25/c2525';
import { Component2526 } from '../c25/c2526';

interface Item841<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode841 { Compact, Expanded, Hidden }

export interface Component841Props extends BaseProps {
  label?: string;
  initialMode?: Mode841;
  children?: ReactNode;
}

function computeItems841(seed: number, size: number): Item841[] {
  const items: Item841[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 210) % 997 });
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

export function Component841({ id, depth, className, onSelect, label = 'Component 841', initialMode = Mode841.Compact }: Component841Props) {
  const [mode, setMode] = useState<Mode841>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems841(210, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode841.Compact ? Mode841.Expanded : Mode841.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode841.Hidden) return null;

  return (
    <section className={classNames('component-841', className, mode === Mode841.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode841.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2524 id={id + '-2524'} depth={depth + 1} onSelect={onSelect} />
        <Component2525 id={id + '-2525'} depth={depth + 1} onSelect={onSelect} />
        <Component2526 id={id + '-2526'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

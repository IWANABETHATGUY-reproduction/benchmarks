import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2932 } from '../c29/c2932';
import { Component2933 } from '../c29/c2933';
import { Component2934 } from '../c29/c2934';

interface Item977<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode977 { Compact, Expanded, Hidden }

export interface Component977Props extends BaseProps {
  label?: string;
  initialMode?: Mode977;
  children?: ReactNode;
}

function computeItems977(seed: number, size: number): Item977[] {
  const items: Item977[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 569) % 997 });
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

export function Component977({ id, depth, className, onSelect, label = 'Component 977', initialMode = Mode977.Compact }: Component977Props) {
  const [mode, setMode] = useState<Mode977>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems977(569, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode977.Compact ? Mode977.Expanded : Mode977.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode977.Hidden) return null;

  return (
    <section className={classNames('component-977', className, mode === Mode977.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode977.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2932 id={id + '-2932'} depth={depth + 1} onSelect={onSelect} />
        <Component2933 id={id + '-2933'} depth={depth + 1} onSelect={onSelect} />
        <Component2934 id={id + '-2934'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

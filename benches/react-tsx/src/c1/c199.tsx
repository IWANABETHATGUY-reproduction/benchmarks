import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component598 } from '../c5/c598';
import { Component599 } from '../c5/c599';
import { Component600 } from '../c6/c600';

interface Item199<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode199 { Compact, Expanded, Hidden }

export interface Component199Props extends BaseProps {
  label?: string;
  initialMode?: Mode199;
  children?: ReactNode;
}

function computeItems199(seed: number, size: number): Item199[] {
  const items: Item199[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 14) % 997 });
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

export function Component199({ id, depth, className, onSelect, label = 'Component 199', initialMode = Mode199.Compact }: Component199Props) {
  const [mode, setMode] = useState<Mode199>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems199(14, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode199.Compact ? Mode199.Expanded : Mode199.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode199.Hidden) return null;

  return (
    <section className={classNames('component-199', className, mode === Mode199.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode199.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component598 id={id + '-598'} depth={depth + 1} onSelect={onSelect} />
        <Component599 id={id + '-599'} depth={depth + 1} onSelect={onSelect} />
        <Component600 id={id + '-600'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

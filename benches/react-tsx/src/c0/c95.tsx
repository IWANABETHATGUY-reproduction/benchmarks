import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component286 } from '../c2/c286';
import { Component287 } from '../c2/c287';
import { Component288 } from '../c2/c288';

interface Item95<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode95 { Compact, Expanded, Hidden }

export interface Component95Props extends BaseProps {
  label?: string;
  initialMode?: Mode95;
  children?: ReactNode;
}

function computeItems95(seed: number, size: number): Item95[] {
  const items: Item95[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 120) % 997 });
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

export function Component95({ id, depth, className, onSelect, label = 'Component 95', initialMode = Mode95.Compact }: Component95Props) {
  const [mode, setMode] = useState<Mode95>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems95(120, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode95.Compact ? Mode95.Expanded : Mode95.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode95.Hidden) return null;

  return (
    <section className={classNames('component-95', className, mode === Mode95.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode95.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component286 id={id + '-286'} depth={depth + 1} onSelect={onSelect} />
        <Component287 id={id + '-287'} depth={depth + 1} onSelect={onSelect} />
        <Component288 id={id + '-288'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component481 } from '../c4/c481';
import { Component482 } from '../c4/c482';
import { Component483 } from '../c4/c483';

interface Item160<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode160 { Compact, Expanded, Hidden }

export interface Component160Props extends BaseProps {
  label?: string;
  initialMode?: Mode160;
  children?: ReactNode;
}

function computeItems160(seed: number, size: number): Item160[] {
  const items: Item160[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 50) % 997 });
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

export function Component160({ id, depth, className, onSelect, label = 'Component 160', initialMode = Mode160.Compact }: Component160Props) {
  const [mode, setMode] = useState<Mode160>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems160(50, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode160.Compact ? Mode160.Expanded : Mode160.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode160.Hidden) return null;

  return (
    <section className={classNames('component-160', className, mode === Mode160.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode160.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component481 id={id + '-481'} depth={depth + 1} onSelect={onSelect} />
        <Component482 id={id + '-482'} depth={depth + 1} onSelect={onSelect} />
        <Component483 id={id + '-483'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

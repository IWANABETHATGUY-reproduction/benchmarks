import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component238 } from '../c2/c238';
import { Component239 } from '../c2/c239';
import { Component240 } from '../c2/c240';

interface Item79<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode79 { Compact, Expanded, Hidden }

export interface Component79Props extends BaseProps {
  label?: string;
  initialMode?: Mode79;
  children?: ReactNode;
}

function computeItems79(seed: number, size: number): Item79[] {
  const items: Item79[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 324) % 997 });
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

export function Component79({ id, depth, className, onSelect, label = 'Component 79', initialMode = Mode79.Compact }: Component79Props) {
  const [mode, setMode] = useState<Mode79>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems79(324, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode79.Compact ? Mode79.Expanded : Mode79.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode79.Hidden) return null;

  return (
    <section className={classNames('component-79', className, mode === Mode79.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode79.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component238 id={id + '-238'} depth={depth + 1} onSelect={onSelect} />
        <Component239 id={id + '-239'} depth={depth + 1} onSelect={onSelect} />
        <Component240 id={id + '-240'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

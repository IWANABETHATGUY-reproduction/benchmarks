import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component160 } from '../c1/c160';
import { Component161 } from '../c1/c161';
import { Component162 } from '../c1/c162';

interface Item53<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode53 { Compact, Expanded, Hidden }

export interface Component53Props extends BaseProps {
  label?: string;
  initialMode?: Mode53;
  children?: ReactNode;
}

function computeItems53(seed: number, size: number): Item53[] {
  const items: Item53[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 402) % 997 });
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

export function Component53({ id, depth, className, onSelect, label = 'Component 53', initialMode = Mode53.Compact }: Component53Props) {
  const [mode, setMode] = useState<Mode53>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems53(402, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode53.Compact ? Mode53.Expanded : Mode53.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode53.Hidden) return null;

  return (
    <section className={classNames('component-53', className, mode === Mode53.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode53.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component160 id={id + '-160'} depth={depth + 1} onSelect={onSelect} />
        <Component161 id={id + '-161'} depth={depth + 1} onSelect={onSelect} />
        <Component162 id={id + '-162'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

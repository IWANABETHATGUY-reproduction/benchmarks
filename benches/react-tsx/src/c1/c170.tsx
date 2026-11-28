import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component511 } from '../c5/c511';
import { Component512 } from '../c5/c512';
import { Component513 } from '../c5/c513';

interface Item170<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode170 { Compact, Expanded, Hidden }

export interface Component170Props extends BaseProps {
  label?: string;
  initialMode?: Mode170;
  children?: ReactNode;
}

function computeItems170(seed: number, size: number): Item170[] {
  const items: Item170[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 354) % 997 });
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

export function Component170({ id, depth, className, onSelect, label = 'Component 170', initialMode = Mode170.Compact }: Component170Props) {
  const [mode, setMode] = useState<Mode170>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems170(354, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode170.Compact ? Mode170.Expanded : Mode170.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode170.Hidden) return null;

  return (
    <section className={classNames('component-170', className, mode === Mode170.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode170.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component511 id={id + '-511'} depth={depth + 1} onSelect={onSelect} />
        <Component512 id={id + '-512'} depth={depth + 1} onSelect={onSelect} />
        <Component513 id={id + '-513'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

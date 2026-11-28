import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1804 } from '../c18/c1804';
import { Component1805 } from '../c18/c1805';
import { Component1806 } from '../c18/c1806';

interface Item601<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode601 { Compact, Expanded, Hidden }

export interface Component601Props extends BaseProps {
  label?: string;
  initialMode?: Mode601;
  children?: ReactNode;
}

function computeItems601(seed: number, size: number): Item601[] {
  const items: Item601[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 621) % 997 });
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

export function Component601({ id, depth, className, onSelect, label = 'Component 601', initialMode = Mode601.Compact }: Component601Props) {
  const [mode, setMode] = useState<Mode601>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems601(621, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode601.Compact ? Mode601.Expanded : Mode601.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode601.Hidden) return null;

  return (
    <section className={classNames('component-601', className, mode === Mode601.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode601.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1804 id={id + '-1804'} depth={depth + 1} onSelect={onSelect} />
        <Component1805 id={id + '-1805'} depth={depth + 1} onSelect={onSelect} />
        <Component1806 id={id + '-1806'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

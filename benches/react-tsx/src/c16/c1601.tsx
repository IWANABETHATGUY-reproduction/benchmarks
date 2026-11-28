import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4804 } from '../c48/c4804';
import { Component4805 } from '../c48/c4805';
import { Component4806 } from '../c48/c4806';

interface Item1601<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1601 { Compact, Expanded, Hidden }

export interface Component1601Props extends BaseProps {
  label?: string;
  initialMode?: Mode1601;
  children?: ReactNode;
}

function computeItems1601(seed: number, size: number): Item1601[] {
  const items: Item1601[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 558) % 997 });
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

export function Component1601({ id, depth, className, onSelect, label = 'Component 1601', initialMode = Mode1601.Compact }: Component1601Props) {
  const [mode, setMode] = useState<Mode1601>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1601(558, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1601.Compact ? Mode1601.Expanded : Mode1601.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1601.Hidden) return null;

  return (
    <section className={classNames('component-1601', className, mode === Mode1601.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1601.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4804 id={id + '-4804'} depth={depth + 1} onSelect={onSelect} />
        <Component4805 id={id + '-4805'} depth={depth + 1} onSelect={onSelect} />
        <Component4806 id={id + '-4806'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

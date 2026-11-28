import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component67 } from './c67';
import { Component68 } from './c68';
import { Component69 } from './c69';

interface Item22<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode22 { Compact, Expanded, Hidden }

export interface Component22Props extends BaseProps {
  label?: string;
  initialMode?: Mode22;
  children?: ReactNode;
}

function computeItems22(seed: number, size: number): Item22[] {
  const items: Item22[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 42) % 997 });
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

export function Component22({ id, depth, className, onSelect, label = 'Component 22', initialMode = Mode22.Compact }: Component22Props) {
  const [mode, setMode] = useState<Mode22>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems22(42, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode22.Compact ? Mode22.Expanded : Mode22.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode22.Hidden) return null;

  return (
    <section className={classNames('component-22', className, mode === Mode22.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode22.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component67 id={id + '-67'} depth={depth + 1} onSelect={onSelect} />
        <Component68 id={id + '-68'} depth={depth + 1} onSelect={onSelect} />
        <Component69 id={id + '-69'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

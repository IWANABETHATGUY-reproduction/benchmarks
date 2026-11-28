import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2404 } from '../c24/c2404';
import { Component2405 } from '../c24/c2405';
import { Component2406 } from '../c24/c2406';

interface Item801<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode801 { Compact, Expanded, Hidden }

export interface Component801Props extends BaseProps {
  label?: string;
  initialMode?: Mode801;
  children?: ReactNode;
}

function computeItems801(seed: number, size: number): Item801[] {
  const items: Item801[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 679) % 997 });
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

export function Component801({ id, depth, className, onSelect, label = 'Component 801', initialMode = Mode801.Compact }: Component801Props) {
  const [mode, setMode] = useState<Mode801>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems801(679, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode801.Compact ? Mode801.Expanded : Mode801.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode801.Hidden) return null;

  return (
    <section className={classNames('component-801', className, mode === Mode801.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode801.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2404 id={id + '-2404'} depth={depth + 1} onSelect={onSelect} />
        <Component2405 id={id + '-2405'} depth={depth + 1} onSelect={onSelect} />
        <Component2406 id={id + '-2406'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
